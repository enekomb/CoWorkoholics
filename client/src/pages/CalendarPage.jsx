import FullCalendar from "@fullcalendar/react"; // It has to be loaded before its plugins.
import dayGridPlugin from "@fullcalendar/daygrid";
import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import ErrorNotice from "../components/ErrorNotice";
import EventDialog from "../components/EventDialog";
import Icon from "../components/Icon";
import { getLanguage } from "../i18n/language";
import { TEXTS, getMeetingTitle } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import {
  addDays,
  addMonths,
  formatDay,
  formatMonth,
  formatShortWeekday,
  formatTimeOf,
  fromOfficeTime,
  getToday,
  toCalendarDate,
  toOfficeTime,
} from "../officeTime";
import { decorateRoom, getRoomTitle } from "../rooms";
import useLoadedData from "../useLoadedData";

const CALENDAR_PLUGINS = [dayGridPlugin];
const TIME_FORMAT = { hour: "2-digit", minute: "2-digit", hour12: false };
const OWN_EVENT_COLOR = "#fb088c";
const EVENT_TEXT_COLOR = "#14161c";
const MAX_EVENTS_PER_DAY = 3;
// The grid also shows the last days of the previous month and the first ones of the next.
const DAYS_BEFORE = 7;
const DAYS_AFTER = 45;

function toDay({ date }) {
  return date.marker.toISOString().slice(0, 10);
}
const formatDayHeader = (header) => formatShortWeekday(toDay(header));
const formatPopoverTitle = (popover) => formatDay(toDay(popover));

function getCurrentMonth() {
  return getToday().slice(0, 7);
}

/** Meetings of a month, each with its room and its day at the office. */
function useMonthEvents(month) {
  const loadEvents = useCallback(async () => {
    const firstDay = `${month}-01`;
    const [rooms, events] = await Promise.all([
      api.fetchRooms(),
      api.fetchEvents(
        fromOfficeTime(addDays(firstDay, -DAYS_BEFORE), 0),
        fromOfficeTime(addDays(firstDay, DAYS_AFTER), 0),
      ),
    ]);
    const roomsById = new Map(rooms.map((room) => [room.id, decorateRoom(room)]));
    return events
      .filter((event) => roomsById.has(event.roomId))
      .map((event) => ({
        ...event,
        room: roomsById.get(event.roomId),
        day: toOfficeTime(event.start).day,
      }));
  }, [month]);
  return useLoadedData(loadEvents);
}

function CalendarToolbar({ month, onMonthChange, isOnlyMine, onOnlyMineChange }) {
  const translate = useTranslate();
  return (
    <div className="toolbar">
      <label className="check">
        <input
          type="checkbox"
          checked={isOnlyMine}
          onChange={(event) => onOnlyMineChange(event.target.checked)}
        />{" "}
        {translate(TEXTS.calendar.onlyMine)}
      </label>
      <button
        type="button"
        className="icon-button previous-month"
        aria-label={translate(TEXTS.calendar.previousMonth)}
        onClick={() => onMonthChange(addMonths(month, -1))}
      >
        <Icon name="previous" />
      </button>
      <button type="button" className="button secondary" onClick={() => onMonthChange(getCurrentMonth())}>
        {translate(TEXTS.calendar.today)}
      </button>
      <button
        type="button"
        className="icon-button next-month"
        aria-label={translate(TEXTS.calendar.nextMonth)}
        onClick={() => onMonthChange(addMonths(month, 1))}
      >
        <Icon name="next" />
      </button>
      <Link className="button" to="/map">
        {translate(TEXTS.calendar.bookRoom)}
      </Link>
    </div>
  );
}

function MonthGrid({ month, events, onOpenEvent }) {
  const translate = useTranslate();
  const gridEvents = events.map((event) => ({
    id: String(event.id),
    title: getMeetingTitle(event.title, translate),
    start: toCalendarDate(event.start),
    end: toCalendarDate(event.end),
    backgroundColor: event.room.color,
    borderColor: event.isMine ? OWN_EVENT_COLOR : event.room.color,
    textColor: EVENT_TEXT_COLOR,
  }));
  return (
    <div className="card month-grid">
      <FullCalendar
        key={month} // A new calendar is the simplest way of moving it from outside.
        plugins={CALENDAR_PLUGINS}
        initialView="dayGridMonth"
        initialDate={`${month}-01`}
        now={toCalendarDate(new Date())}
        locale={getLanguage()}
        dayHeaderFormat={formatDayHeader}
        dayPopoverFormat={formatPopoverTitle}
        closeHint={translate(TEXTS.app.close)}
        headerToolbar={false}
        firstDay={1}
        height="auto"
        dayMaxEvents={MAX_EVENTS_PER_DAY}
        moreLinkContent={({ num: count }) => translate(TEXTS.calendar.moreMeetings, { count })}
        eventDisplay="block"
        events={gridEvents}
        eventTimeFormat={TIME_FORMAT}
        displayEventEnd={false}
        eventClick={({ event }) => onOpenEvent(Number(event.id))}
      />
    </div>
  );
}

function groupByDay(events) {
  const eventsByDay = new Map();
  for (const event of events) {
    eventsByDay.set(event.day, [...(eventsByDay.get(event.day) ?? []), event]);
  }
  return [...eventsByDay];
}

/** List with the meetings left in the month. It replaces the grid on phones, where it is too small. */
function MonthAgenda({ month, events, onOpenEvent }) {
  const translate = useTranslate();
  const today = getToday();
  const days = groupByDay(events.filter(({ day }) => day.startsWith(month) && day >= today));
  return (
    <div className="month-agenda">
      {days.length === 0 && <p className="notice">{translate(TEXTS.calendar.noMeetingsLeft)}</p>}
      {days.map(([day, dayEvents]) => (
        <section key={day}>
          <h2>{formatDay(day)}</h2>
          {dayEvents.map((event) => (
            <button
              key={event.id}
              type="button"
              className="card agenda-item"
              style={{ "--room": event.room.color }}
              onClick={() => onOpenEvent(event.id)}
            >
              <time>{formatTimeOf(event.start)}</time>
              <span className="room-text">
                <strong>{getMeetingTitle(event.title, translate)}</strong>
                <span className="muted">
                  {getRoomTitle(event.room, translate)}
                  {event.isMine && ` · ${translate(TEXTS.calendar.yours)}`}
                </span>
              </span>
            </button>
          ))}
        </section>
      ))}
    </div>
  );
}

export default function CalendarPage() {
  const [month, setMonth] = useState(getCurrentMonth);
  const [isOnlyMine, setIsOnlyMine] = useState(false);
  const [openEventId, setOpenEventId] = useState(null);
  const { data, error, reload } = useMonthEvents(month);
  useTranslate(); // The name of the month follows the language.

  const events = useMemo(
    () => (data ?? []).filter((event) => !isOnlyMine || event.isMine),
    [data, isOnlyMine],
  );
  const openEvent = data?.find((event) => event.id === openEventId);

  return (
    <div className="page">
      <header className="page-head">
        <h1>{formatMonth(month)}</h1>
        <CalendarToolbar
          month={month}
          onMonthChange={setMonth}
          isOnlyMine={isOnlyMine}
          onOnlyMineChange={setIsOnlyMine}
        />
      </header>
      {error && <ErrorNotice error={error} onRetry={reload} />}
      <MonthGrid month={month} events={events} onOpenEvent={setOpenEventId} />
      {data && <MonthAgenda month={month} events={events} onOpenEvent={setOpenEventId} />}
      {openEvent && (
        <EventDialog
          event={openEvent}
          onClose={() => setOpenEventId(null)}
          onCancelled={() => {
            setOpenEventId(null);
            reload();
          }}
        />
      )}
    </div>
  );
}
