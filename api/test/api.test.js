// Tests the whole API against a temporary database.
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { after, before, test } = require("node:test");

const temporaryFolder = fs.mkdtempSync(path.join(os.tmpdir(), "coworkoholics-"));
process.env.NODE_ENV = "test";
process.env.DATABASE_URL = `file:${path.join(temporaryFolder, "test.db")}`;
process.env.COOKIE_SECRET = "x".repeat(32);

const apiFolder = path.join(__dirname, "..");
const prismaCommand = path.join(apiFolder, "node_modules/.bin/prisma");
execFileSync(prismaCommand, ["migrate", "deploy"], { cwd: apiFolder, stdio: "ignore" });

const { sign } = require("cookie-signature");
const { PrismaClient } = require("@prisma/client");
const { createApp } = require("../source/app");
const { DAY, fromOfficeTime } = require("../source/rules/office-time");
const { addSampleData } = require("../source/sample-data");

const database = new PrismaClient();
const nextWeek = new Date(Date.now() + 7 * DAY).toISOString().slice(0, 10);
const sessionCookies = new Map();
let server;
let address;

before(async () => {
  await addSampleData(database, { days: 0 }); // Only rooms and people.
  server = createApp(database).listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  address = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  server.close();
  await database.$disconnect();
  fs.rmSync(temporaryFolder, { recursive: true });
});

function send(method, path, { body, cookie = "" } = {}) {
  return fetch(address + path, {
    method,
    headers: { ...(body && { "Content-Type": "application/json" }), cookie },
    body: body && JSON.stringify(body),
  });
}

async function assertStatus(expectedStatus, ...request) {
  const response = await send(...request);
  assert.equal(response.status, expectedStatus, JSON.stringify(request));
  return response;
}

function readCookies(response) {
  return response.headers.getSetCookie().map((cookie) => cookie.split(";")[0]);
}

async function signIn(name) {
  if (!sessionCookies.has(name)) {
    const body = { name, email: `${name}@mail.test` };
    const response = await assertStatus(201, "POST", "/users/session", { body });
    sessionCookies.set(
      name,
      readCookies(response).find((cookie) => cookie.startsWith("cw_session")),
    );
  }
  return sessionCookies.get(name);
}

async function createBooking(startTime, endTime, changes) {
  const [room] = await (await send("GET", "/rooms")).json();
  return {
    title: "Meeting",
    roomId: room.id,
    start: fromOfficeTime(nextWeek, startTime),
    end: fromOfficeTime(nextWeek, endTime),
    ...changes,
  };
}

test("a copy of an old session does not work", async () => {
  const [, id] = decodeURIComponent(await signIn("ane")).match(/s:(\d+)\./);
  const signCookie = (value) => `cw_session=${encodeURIComponent(`s:${sign(value, process.env.COOKIE_SECRET)}`)}`;
  await assertStatus(200, "GET", "/events", { cookie: signCookie(`${id}.${Date.now() + DAY}`) });
  await assertStatus(401, "GET", "/events", { cookie: signCookie(`${id}.${Date.now() - 1}`) });
  await assertStatus(401, "GET", "/events", { cookie: signCookie(id) });
});

test("bookings cannot be seen or made without a session, or with a forged cookie", async () => {
  const body = await createBooking("10:00", "11:00");
  await assertStatus(401, "GET", "/events");
  await assertStatus(401, "POST", "/events", { body });
  await assertStatus(401, "GET", "/events", { cookie: "cw_session=1" });
  await assertStatus(401, "GET", "/events", { cookie: "cw_session=s%3A1.forged" });
});

test("meetings cannot overlap, but one can follow another", async () => {
  const ane = await signIn("ane");
  const jon = await signIn("jon");
  await assertStatus(201, "POST", "/events", { body: await createBooking("10:00", "11:00"), cookie: ane });
  const overlappingTimes = [
    ["10:00", "11:00"],
    ["10:30", "10:45"],
    ["09:30", "10:15"],
    ["09:00", "12:00"],
  ];
  for (const [startTime, endTime] of overlappingTimes) {
    const body = await createBooking(startTime, endTime);
    const response = await assertStatus(409, "POST", "/events", { body, cookie: jon });
    const { fields, details } = await response.json();
    assert.deepEqual(
      { fields, details },
      { fields: { time: "alreadyBooked" }, details: { title: "Private booking" } },
    );
  }
  await assertStatus(201, "POST", "/events", { body: await createBooking("11:00", "12:00"), cookie: jon });
});

test("only one person gets a slot that several ask for at the same time", async () => {
  const cookie = await signIn("leire");
  const body = await createBooking("15:00", "16:00");
  const responses = await Promise.all(
    Array.from({ length: 10 }, () => send("POST", "/events", { body, cookie })),
  );
  const countStatus = (status) => responses.filter((response) => response.status === status).length;
  assert.equal(countStatus(201), 1);
  assert.equal(countStatus(409), 9);
});

test("only the organiser can cancel", async () => {
  const ane = await signIn("ane");
  const jon = await signIn("jon");
  const body = await createBooking("17:00", "18:00");
  const { id } = await (await send("POST", "/events", { body, cookie: ane })).json();
  await assertStatus(403, "DELETE", `/events/${id}`, { cookie: jon });
  await assertStatus(204, "DELETE", `/events/${id}`, { cookie: ane });
  await assertStatus(404, "DELETE", `/events/${id}`, { cookie: ane });
  await assertStatus(404, "DELETE", "/events/abc", { cookie: ane });
});

test("nobody can use the email of someone else, but everyone can come back with their own", async () => {
  const nora = { name: "Nora", email: "nora@mail.test" };
  const cookies = readCookies(await assertStatus(201, "POST", "/users/session", { body: nora }));
  await assertStatus(409, "POST", "/users/session", { body: { ...nora, name: "Intruder" } });
  await assertStatus(409, "POST", "/users/session", { body: nora, cookie: "cw_known=1,2,3,4,5,6,7,8" });
  const knownPeople = cookies.find((cookie) => cookie.startsWith("cw_known"));
  await assertStatus(201, "POST", "/users/session", { body: nora, cookie: knownPeople });
  const events = await (await send("GET", "/events", { cookie: cookies.join("; ") })).json();
  assert.ok(events.length > 0);
  assert.ok(events.every((event) => !event.organiser?.email));
});

test("what a visitor writes is not shown to the others", async () => {
  const secret = { title: "Secret plan", meetingLink: "https://meet.example/secret" };
  const ane = await signIn("ane");
  const body = await createBooking("18:00", "19:00", secret);
  const own = await (await assertStatus(201, "POST", "/events", { body, cookie: ane })).json();
  assert.equal(own.title, secret.title);
  const events = await (await send("GET", "/events", { cookie: await signIn("jon") })).json();
  const seenByOthers = events.find(({ id }) => id === own.id);
  assert.equal(seenByOthers.title, "Private booking");
  assert.equal(seenByOthers.meetingLink, null);
  assert.equal(seenByOthers.organiser, null);
});

test("one person cannot fill the calendar, not even all at once", async () => {
  const cookie = await signIn("greedy");
  const bodies = [];
  for (let hour = 8; hour < 19; hour++) {
    const day = new Date(Date.now() + 14 * DAY).toISOString().slice(0, 10);
    const start = fromOfficeTime(day, `${String(hour).padStart(2, "0")}:00`);
    bodies.push(await createBooking("08:00", "09:00", { start, end: new Date(start.getTime() + 3_600_000) }));
  }
  const responses = await Promise.all(bodies.map((body) => send("POST", "/events", { body, cookie })));
  assert.deepEqual(responses.map(({ status }) => status).sort(), [...Array(10).fill(201), 409]);
});

test("errors are clear and hide the internal details", async () => {
  const cookie = await signIn("ane");
  const body = await createBooking("10:00", "11:00", { roomId: 999 });
  await assertStatus(404, "POST", "/events", { body, cookie });
  const brokenRequest = await fetch(`${address}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json", cookie },
    body: "{",
  });
  assert.equal(brokenRequest.status, 400);
  assert.deepEqual(await brokenRequest.json(), { code: "invalidRequest" });
  await assertStatus(400, "GET", "/events?from=nothing", { cookie });
  await assertStatus(403, "POST", "/users/session", { body: { name: "Sample", email: "ane@example.com" } });
  await assertStatus(404, "GET", "/users");
});

test("the sample data is not duplicated", async () => {
  await addSampleData(database);
  const eventCount = await database.event.count();
  await addSampleData(database);
  assert.equal(await database.event.count(), eventCount);
  assert.ok(eventCount >= 10);
});
