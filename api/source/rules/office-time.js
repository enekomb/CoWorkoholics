// The office is in Bilbao: its opening hours follow the clock there, wherever the visitor is.
const OFFICE_TIME_ZONE = "Europe/Madrid";
const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

const officeClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: OFFICE_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Day ("2026-01-15") and minute of the day (570 is 09:30) at the office. */
function toOfficeTime(date) {
  const parts = Object.fromEntries(officeClock.formatToParts(date).map(({ type, value }) => [type, value]));
  return {
    day: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** Moment in which the office clock shows that time. Takes daylight saving into account. */
function fromOfficeTime(day, clockTime) {
  const [hours, minutes] = clockTime.split(":").map(Number);
  const firstGuess = new Date(`${day}T${clockTime}:00Z`);
  const drift = toOfficeTime(firstGuess).minutes - (hours * 60 + minutes);
  return new Date(firstGuess.getTime() - drift * MINUTE);
}

module.exports = { MINUTE, DAY, toOfficeTime, fromOfficeTime };
