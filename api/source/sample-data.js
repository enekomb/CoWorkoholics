// Rooms of the office and sample meetings, so that the demo never looks empty.
// The client translates these texts: see `sampleMeetings` and `rooms` in client/src/i18n/texts.js.
const { DAY, MINUTE, fromOfficeTime, toOfficeTime } = require("./rules/office-time");
const { findOverlap } = require("./bookings");

const SAMPLE_EMAIL_DOMAIN = "@example.com";
const DAYS_TO_FILL = 14;
const NOON = "12:00:00Z";

const ROOMS = [
  { name: "Room01", capacity: 4, description: "Small room for quick huddles" },
  { name: "Room02", capacity: 8, description: "Quiet corner room with a big screen" },
  { name: "Room03", capacity: 6, description: "Curved room, good for interviews" },
  { name: "Room04", capacity: 20, description: "The large one: workshops and presentations" },
  { name: "Room05", capacity: 12, description: "Canteen, open for informal meetings" },
  { name: "Room06", capacity: 2, description: "Private and comfortable lactation room" },
];

const ORGANISERS = [
  { name: "Ane Etxeberria", email: `ane${SAMPLE_EMAIL_DOMAIN}` },
  { name: "Jon Garmendia", email: `jon${SAMPLE_EMAIL_DOMAIN}` },
  { name: "Leire Ugarte", email: `leire${SAMPLE_EMAIL_DOMAIN}` },
];
const [ANE, JON, LEIRE] = ORGANISERS.map((organiser) => organiser.email);

// `weekdays` goes from 1 (Monday) to 5 (Friday) and `minutes` is how long the meeting lasts.
const MEETINGS = [
  {
    title: "Daily stand-up",
    weekdays: [1, 2, 3, 4, 5],
    time: "09:30",
    minutes: 30,
    room: "Room01",
    organiser: ANE,
  },
  { title: "Sprint planning", weekdays: [1], time: "11:00", minutes: 90, room: "Room04", organiser: JON },
  {
    title: "Client presentation",
    weekdays: [2],
    time: "12:00",
    minutes: 60,
    room: "Room02",
    organiser: LEIRE,
  },
  {
    title: "Interview: frontend developer",
    weekdays: [3],
    time: "10:00",
    minutes: 60,
    room: "Room03",
    organiser: ANE,
  },
  { title: "Design workshop", weekdays: [3], time: "15:00", minutes: 120, room: "Room04", organiser: LEIRE },
  {
    title: "Accessibility review",
    weekdays: [4],
    time: "16:00",
    minutes: 60,
    room: "Room02",
    organiser: JON,
  },
  {
    title: "Friday lunch and learn",
    weekdays: [5],
    time: "14:00",
    minutes: 60,
    room: "Room05",
    organiser: ANE,
  },
];

async function saveRooms(database) {
  const rooms = await Promise.all(
    ROOMS.map((room) => database.room.upsert({ where: { name: room.name }, update: room, create: room })),
  );
  return new Map(rooms.map((room) => [room.name, room]));
}

async function saveOrganisers(database) {
  const users = await Promise.all(
    ORGANISERS.map((organiser) =>
      database.user.upsert({ where: { email: organiser.email }, update: {}, create: organiser }),
    ),
  );
  return new Map(users.map((user) => [user.email, user]));
}

/** Adds the missing sample meetings of the next days. It never deletes, so it can be repeated. */
async function addSampleData(database, { now = new Date(), days = DAYS_TO_FILL } = {}) {
  const roomsByName = await saveRooms(database);
  const usersByEmail = await saveOrganisers(database);

  for (let daysAhead = 0; daysAhead < days; daysAhead++) {
    const { day } = toOfficeTime(new Date(now.getTime() + daysAhead * DAY));
    const weekday = new Date(`${day}T${NOON}`).getUTCDay();
    for (const meeting of MEETINGS.filter(({ weekdays }) => weekdays.includes(weekday))) {
      const room = roomsByName.get(meeting.room);
      const start = fromOfficeTime(day, meeting.time);
      const end = new Date(start.getTime() + meeting.minutes * MINUTE);
      if (await findOverlap(database, { roomId: room.id, start, end })) continue;
      await database.event.create({
        data: {
          title: meeting.title,
          start,
          end,
          roomName: room.name,
          roomId: room.id,
          userId: usersByEmail.get(meeting.organiser).id,
        },
      });
    }
  }
}

function isSampleUser(user) {
  return Boolean(user?.email.endsWith(SAMPLE_EMAIL_DOMAIN));
}

module.exports = { addSampleData, isSampleUser };
