// Rules of the forms. They need neither the database nor the network, so they can be tested alone.
// Every error is a code that the client translates.
const { DAY, MINUTE, toOfficeTime } = require("./office-time");

const OPENING_MINUTE = 8 * 60;
const CLOSING_MINUTE = 20 * 60;
const SLOT_LENGTH = 15 * MINUTE;
const MAX_BOOKING_LENGTH = 8 * 60 * MINUTE;
const MAX_TIME_AHEAD = 180 * DAY;
const MAX_LINK_LENGTH = 500;
const MAX_EMAIL_LENGTH = 254;

// Only full dates with a time zone, such as "2026-01-15T10:00:00.000Z".
const ISO_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/;
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

function parseDate(value) {
  if (typeof value !== "string" || !ISO_DATE.test(value)) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function cleanText(value) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

function hasLengthBetween(text, minimum, maximum) {
  return text.length >= minimum && text.length <= maximum;
}

function isSecureLink(text) {
  try {
    return new URL(text).protocol === "https:" && text.length <= MAX_LINK_LENGTH;
  } catch {
    return false;
  }
}

function isWithinOpeningHours(start, end) {
  const opening = toOfficeTime(start);
  const closing = toOfficeTime(end);
  return (
    opening.day === closing.day && opening.minutes >= OPENING_MINUTE && closing.minutes <= CLOSING_MINUTE
  );
}

function findTimeError(start, end, now) {
  if (!start || !end) return "invalidTime";
  if (end <= start) return "endBeforeStart";
  if (start % SLOT_LENGTH || end % SLOT_LENGTH) return "wrongSlot";
  if (end - start > MAX_BOOKING_LENGTH) return "tooLong";
  // The slot that has just started can still be booked.
  if (start < now - SLOT_LENGTH) return "alreadyPassed";
  if (start - now > MAX_TIME_AHEAD) return "tooFarAhead";
  if (!isWithinOpeningHours(start, end)) return "officeClosed";
  return null;
}

/** Leaves only the fields that have an error, or returns null if there are none. */
function collectErrors(errorByField) {
  const errors = Object.entries(errorByField).filter(([, error]) => error);
  return errors.length > 0 ? Object.fromEntries(errors) : null;
}

/** Returns the clean booking as `data`, or a code for each wrong field as `errors`. */
function validateBooking(body, now = new Date()) {
  const title = cleanText(body?.title);
  const meetingLink = cleanText(body?.meetingLink);
  const roomId = body?.roomId;
  const start = parseDate(body?.start);
  const end = parseDate(body?.end);

  const errors = collectErrors({
    title: hasLengthBetween(title, 3, 80) ? null : "titleLength",
    room: Number.isInteger(roomId) && roomId > 0 ? null : "roomMissing",
    meetingLink: !meetingLink || isSecureLink(meetingLink) ? null : "insecureLink",
    time: findTimeError(start, end, now),
  });
  if (errors) return { errors };
  return {
    data: { title, roomId, meetingLink: meetingLink ? new URL(meetingLink).href : null, start, end },
  };
}

function validateUser(body) {
  const name = cleanText(body?.name);
  const email = cleanText(body?.email).toLowerCase();
  const isEmailValid = email.length <= MAX_EMAIL_LENGTH && EMAIL.test(email);
  const errors = collectErrors({
    name: hasLengthBetween(name, 2, 60) ? null : "nameLength",
    email: isEmailValid ? null : "invalidEmail",
  });
  return errors ? { errors } : { data: { name, email } };
}

module.exports = { validateBooking, validateUser };
