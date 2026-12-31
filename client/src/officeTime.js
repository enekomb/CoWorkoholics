// Everything is shown in the time of the office (Bilbao), wherever the visitor is.
// A day is a text such as "2026-01-15" and a time, the minutes since midnight: 570 is 09:30.
import { getLanguage, getLocale } from "./i18n/language";

const OFFICE_TIME_ZONE = "Europe/Madrid";
const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;
export const SLOT_MINUTES = 15;
export const OPENING_TIME = 8 * 60;
export const CLOSING_TIME = 20 * 60;
export const MAX_MEETING_MINUTES = 8 * 60;
export const MAX_DAYS_AHEAD = 180;

// Not every browser knows the names of the dates in Basque.
const BASQUE_WEEKDAYS = "Igandea Astelehena Asteartea Asteazkena Osteguna Ostirala Larunbata".split(" ");
const BASQUE_SHORT_WEEKDAYS = ["Ig.", "Al.", "Ar.", "Az.", "Og.", "Or.", "Lr."];
const BASQUE_MONTHS =
  "urtarrila otsaila martxoa apirila maiatza ekaina uztaila abuztua iraila urria azaroa abendua".split(" ");

const officeClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: OFFICE_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function toOfficeTime(date) {
  const parts = Object.fromEntries(
    officeClock.formatToParts(new Date(date)).map(({ type, value }) => [type, value]),
  );
  return {
    day: `${parts.year}-${parts.month}-${parts.day}`,
    time: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** Moment in which the office clock shows that time. Takes daylight saving into account. */
export function fromOfficeTime(day, time) {
  const toUtcMilliseconds = (utcDay, utcTime) => Date.parse(`${utcDay}T00:00:00Z`) + utcTime * MINUTE;
  const firstGuess = toUtcMilliseconds(day, time);
  const shownByClock = toOfficeTime(firstGuess);
  const drift = toUtcMilliseconds(shownByClock.day, shownByClock.time) - firstGuess;
  return new Date(firstGuess - drift);
}

export function getToday() {
  return toOfficeTime(new Date()).day;
}

function toNoon(day) {
  return new Date(`${day}T12:00:00Z`);
}

export function addDays(day, amount) {
  return new Date(toNoon(day).getTime() + amount * DAY).toISOString().slice(0, 10);
}

/** `month` is a text such as "2026-01". */
export function addMonths(month, amount) {
  const [year, monthNumber] = month.split("-").map(Number);
  return new Date(Date.UTC(year, monthNumber - 1 + amount, 1)).toISOString().slice(0, 7);
}

/** 570 → "09:30" */
export function formatTime(time) {
  const padNumber = (number) => String(number).padStart(2, "0");
  return `${padNumber(Math.floor(time / 60))}:${padNumber(time % 60)}`;
}

export function formatTimeOf(date) {
  return formatTime(toOfficeTime(date).time);
}

function capitalise(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatUtcDate(date, options) {
  return capitalise(new Intl.DateTimeFormat(getLocale(), { timeZone: "UTC", ...options }).format(date));
}

/** "2027-01-20" → "Miércoles, 20 de enero" */
export function formatDay(day) {
  const date = toNoon(day);
  if (getLanguage() === "eu") {
    return `${BASQUE_WEEKDAYS[date.getUTCDay()]}, ${BASQUE_MONTHS[date.getUTCMonth()]}k ${date.getUTCDate()}`;
  }
  return formatUtcDate(date, { weekday: "long", day: "numeric", month: "long" });
}

/** "2027-01-20" → "Mié" */
export function formatShortWeekday(day) {
  const date = toNoon(day);
  if (getLanguage() === "eu") return BASQUE_SHORT_WEEKDAYS[date.getUTCDay()];
  return formatUtcDate(date, { weekday: "short" });
}

/** "2027-01" → "Enero de 2027" */
export function formatMonth(month) {
  const date = toNoon(`${month}-01`);
  if (getLanguage() === "eu") {
    return `${capitalise(BASQUE_MONTHS[date.getUTCMonth()])} ${date.getUTCFullYear()}`;
  }
  return formatUtcDate(date, { month: "long", year: "numeric" });
}

/** 90 → "1 h 30 min" */
export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return [hours && `${hours} h`, remainingMinutes && `${remainingMinutes} min`].filter(Boolean).join(" ");
}

/** Date without a time zone, so that the calendar shows it as it is. */
export function toCalendarDate(date) {
  const { day, time } = toOfficeTime(date);
  return `${day}T${formatTime(time)}:00`;
}

/** First time that can still be booked that day, or null if the office has closed. */
export function findFirstSlot(day) {
  const now = toOfficeTime(new Date());
  if (day > now.day) return OPENING_TIME;
  const currentSlot = Math.floor(now.time / SLOT_MINUTES) * SLOT_MINUTES;
  const slot = Math.max(OPENING_TIME, currentSlot);
  return day === now.day && slot < CLOSING_TIME ? slot : null;
}

/** Times from `first` to `last`, both included, one every slot. */
export function listSlots(first, last) {
  const slots = [];
  for (let time = first; time <= last; time += SLOT_MINUTES) slots.push(time);
  return slots;
}

/** Meetings of a room on a day, in order, with their `start` and `end` as office times. */
export function listMeetings(events, roomId, day) {
  return events
    .filter((event) => event.roomId === roomId && toOfficeTime(event.start).day === day)
    .map((event) => {
      const start = toOfficeTime(event.start).time;
      const minutes = (new Date(event.end) - new Date(event.start)) / MINUTE;
      return { id: event.id, title: event.title, start, end: start + minutes };
    })
    .sort((first, second) => first.start - second.start);
}
