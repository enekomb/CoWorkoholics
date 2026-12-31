const assert = require("node:assert");
const { test } = require("node:test");
const { fromOfficeTime } = require("../source/rules/office-time");
const { validateBooking, validateUser } = require("../source/rules/validation");

const NOW = new Date("2026-06-01T06:00:00Z"); // Monday, 08:00 at the office.
const VALID_BOOKING = {
  title: "Weekly",
  roomId: 1,
  start: "2026-06-02T08:00:00.000Z",
  end: "2026-06-02T09:00:00.000Z",
};

function assertRejected(change, field, code) {
  const { errors } = validateBooking({ ...VALID_BOOKING, ...change }, NOW);
  assert.equal(errors?.[field], code, JSON.stringify(change));
}

test("accepts a correct booking and cleans it", () => {
  const booking = { ...VALID_BOOKING, title: "  Weekly   sync ", meetingLink: "https://zoom.us/j/1" };
  const { data } = validateBooking(booking, NOW);
  assert.equal(data.title, "Weekly sync");
  assert.equal(data.meetingLink, "https://zoom.us/j/1");
});

test("rejects wrong data", () => {
  assertRejected({ title: "  " }, "title", "titleLength");
  assertRejected({ title: "x".repeat(81) }, "title", "titleLength");
  assertRejected({ title: { a: 1 } }, "title", "titleLength");
  assertRejected({ roomId: "1" }, "room", "roomMissing");
  assertRejected({ meetingLink: "javascript:alert(1)" }, "meetingLink", "insecureLink");
  assertRejected({ meetingLink: "http://zoom.us" }, "meetingLink", "insecureLink");
  assertRejected({ start: "undefined-NaN-1" }, "time", "invalidTime");
  assertRejected({ start: "2026-06-02T08:00:00" }, "time", "invalidTime"); // No time zone.
  assert.ok(validateBooking(null, NOW).errors);
});

test("rejects impossible times", () => {
  assertRejected({ end: VALID_BOOKING.start }, "time", "endBeforeStart");
  assertRejected({ start: "2026-05-31T08:00:00Z", end: "2026-05-31T09:00:00Z" }, "time", "alreadyPassed");
  assertRejected({ start: "2026-06-02T05:45:00Z" }, "time", "officeClosed"); // 07:45.
  assertRejected({ start: "2026-06-02T17:00:00Z", end: "2026-06-02T18:15:00Z" }, "time", "officeClosed");
  assertRejected({ start: "2026-06-02T08:07:00Z" }, "time", "wrongSlot");
  assertRejected({ end: "2026-06-02T17:00:00Z" }, "time", "tooLong"); // Nine hours.
  assertRejected({ start: "2027-06-02T08:00:00Z", end: "2027-06-02T09:00:00Z" }, "time", "tooFarAhead");
});

test("validates the person", () => {
  const { data } = validateUser({ name: " Ane ", email: "ANE@Mail.com" });
  assert.deepEqual(data, { name: "Ane", email: "ane@mail.com" });
  assert.equal(validateUser({ name: "A", email: "x" }).errors.email, "invalidEmail");
  assert.equal(validateUser(undefined).errors.name, "nameLength");
});

test("the office clock follows daylight saving", () => {
  assert.equal(fromOfficeTime("2026-01-15", "09:30").toISOString(), "2026-01-15T08:30:00.000Z");
  assert.equal(fromOfficeTime("2026-07-15", "09:30").toISOString(), "2026-07-15T07:30:00.000Z");
});
