import { useCallback, useMemo, useState } from "react";
import { api } from "../api";
import BookingDialog from "../components/BookingDialog";
import ErrorNotice from "../components/ErrorNotice";
import Icon from "../components/Icon";
import RoomMap from "../components/RoomMap";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import {
  CLOSING_TIME,
  MAX_DAYS_AHEAD,
  OPENING_TIME,
  SLOT_MINUTES,
  addDays,
  findFirstSlot,
  formatDay,
  formatTime,
  fromOfficeTime,
  getToday,
  listMeetings,
  listSlots,
} from "../officeTime";
import { ROOM_TYPE_COLORS, decorateRoom, getRoomDescription, getRoomTitle } from "../rooms";
import useLoadedData from "../useLoadedData";

const SELECTABLE_TIMES = listSlots(OPENING_TIME, CLOSING_TIME - SLOT_MINUTES);

/** First day and time with the office open: today, or tomorrow if it has already closed. */
function findNextOpenMoment() {
  const today = getToday();
  const firstSlot = findFirstSlot(today);
  if (firstSlot === null) return { day: addDays(today, 1), time: OPENING_TIME };
  return { day: today, time: firstSlot };
}

/** Whether a room is busy at that time and until when. `until` is null if nothing else is booked. */
function getAvailability(meetings, time) {
  const currentMeeting = meetings.find(({ start, end }) => time >= start && time < end);
  if (!currentMeeting) {
    const nextMeeting = meetings.find(({ start }) => start > time);
    return { isBusy: false, until: nextMeeting?.start ?? null };
  }
  // Meetings that follow one another count as a single one.
  const busyUntil = meetings.reduce(
    (until, { start, end }) => (start === until ? end : until),
    currentMeeting.end,
  );
  return { isBusy: true, until: busyUntil };
}

function describeAvailability({ isBusy, until }, translate) {
  if (until === null) return translate(TEXTS.map.freeAllDay);
  return translate(isBusy ? TEXTS.map.busyUntil : TEXTS.map.freeUntil, { time: formatTime(until) });
}

function MomentPicker({ moment, onChange }) {
  const translate = useTranslate();
  const { day, time } = moment;
  return (
    <div className="toolbar">
      <label>
        {translate(TEXTS.map.day)}
        <input
          type="date"
          value={day}
          min={getToday()}
          max={addDays(getToday(), MAX_DAYS_AHEAD)}
          onChange={(event) => event.target.value && onChange({ day: event.target.value, time })}
        />
      </label>
      <label>
        {translate(TEXTS.map.time)}
        <select value={time} onChange={(event) => onChange({ day, time: Number(event.target.value) })}>
          {SELECTABLE_TIMES.map((option) => (
            <option key={option} value={option}>
              {formatTime(option)}
            </option>
          ))}
        </select>
      </label>
      <button type="button" className="button secondary" onClick={() => onChange(findNextOpenMoment())}>
        {translate(TEXTS.map.now)}
      </button>
    </div>
  );
}

function MapLegend() {
  const translate = useTranslate();
  return (
    <ul className="legend">
      {Object.entries(ROOM_TYPE_COLORS).map(([type, color]) => (
        <li key={type}>
          <span className="legend-color" style={{ background: color }} /> {translate(TEXTS.roomTypes[type])}
        </li>
      ))}
      <li>
        <span className="legend-color busy" /> {translate(TEXTS.map.busy)}
      </li>
    </ul>
  );
}

function RoomCard({ room, isActive, onHover, onSelect }) {
  const translate = useTranslate();
  return (
    <li>
      <button
        type="button"
        className={isActive ? "card room-card active" : "card room-card"}
        style={{ "--room": room.color }}
        onClick={() => onSelect(room)}
        onMouseEnter={() => onHover(room.id)}
        onMouseLeave={() => onHover(null)}
      >
        <span className="room-number">{room.number}</span>
        <span className="room-text">
          <strong>{getRoomTitle(room, translate)}</strong>
          <span className="muted">{getRoomDescription(room, translate)}</span>
        </span>
        <span className="room-status">
          <span className={room.isBusy ? "status busy" : "status free"}>
            {describeAvailability(room, translate)}
          </span>
          <span className="with-icon muted">
            <Icon name="people" size={16} /> {room.capacity}
          </span>
        </span>
      </button>
    </li>
  );
}

/** Rooms of the office with their availability at the chosen moment. */
function useRoomsAt({ day, time }) {
  const loadRooms = useCallback(async () => (await api.fetchRooms()).map(decorateRoom), []);
  const loadEvents = useCallback(
    () => api.fetchEvents(fromOfficeTime(day, 0), fromOfficeTime(addDays(day, 1), 0)),
    [day],
  );
  const rooms = useLoadedData(loadRooms);
  const events = useLoadedData(loadEvents);

  const availableRooms = useMemo(() => {
    if (!rooms.data || !events.data) return [];
    return rooms.data.map((room) => ({
      ...room,
      ...getAvailability(listMeetings(events.data, room.id, day), time),
    }));
  }, [rooms.data, events.data, day, time]);

  function reload() {
    rooms.reload();
    events.reload();
  }

  return { rooms: availableRooms, error: rooms.error ?? events.error, reload };
}

export default function MapPage() {
  const translate = useTranslate();
  const [moment, setMoment] = useState(findNextOpenMoment);
  const [hoveredRoomId, setHoveredRoomId] = useState(null);
  const [roomToBook, setRoomToBook] = useState(null);
  const { rooms, error, reload } = useRoomsAt(moment);

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>{translate(TEXTS.map.title)}</h1>
          <p className="muted">
            {translate(TEXTS.map.moment, { day: formatDay(moment.day), time: formatTime(moment.time) })}
          </p>
        </div>
        <MomentPicker moment={moment} onChange={setMoment} />
      </header>

      {error && <ErrorNotice error={error} onRetry={reload} />}
      {!error && rooms.length === 0 && (
        <p className="notice" role="status">
          {translate(TEXTS.map.loadingRooms)}
        </p>
      )}
      {rooms.length > 0 && (
        <div className="map-layout">
          <div className="card map-card">
            <RoomMap
              rooms={rooms}
              activeRoomId={hoveredRoomId}
              onHover={setHoveredRoomId}
              onSelect={setRoomToBook}
            />
            <MapLegend />
          </div>
          <ul className="room-list">
            {rooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                isActive={hoveredRoomId === room.id}
                onHover={setHoveredRoomId}
                onSelect={setRoomToBook}
              />
            ))}
          </ul>
        </div>
      )}
      {roomToBook && (
        <BookingDialog
          room={roomToBook}
          initialDay={moment.day}
          initialStart={moment.time}
          onClose={() => setRoomToBook(null)}
          onBooked={() => {
            setRoomToBook(null);
            reload();
          }}
        />
      )}
    </div>
  );
}
