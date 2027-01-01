import { useState } from "react";
import { api } from "../api";
import { describeError, describeFormErrors } from "../errorTexts";
import { TEXTS, getMeetingTitle } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import {
  MAX_DAYS_AHEAD,
  addDays,
  formatDay,
  formatDuration,
  formatTime,
  fromOfficeTime,
  getToday,
} from "../officeTime";
import { getRoomDescription, getRoomTitle } from "../rooms";
import useFreeSlots from "../useFreeSlots";
import DayTimeline from "./DayTimeline";
import Dialog from "./Dialog";
import Field from "./Field";
import Icon from "./Icon";
import { useToast } from "./Toast";

function RoomDetails({ room, slots }) {
  const translate = useTranslate();
  const { day, meetings, start, end } = slots;
  return (
    <aside className="room-details" style={{ "--room": room.color }}>
      <p className="room-number">{room.number}</p>
      <p>{getRoomDescription(room, translate)}</p>
      <p className="with-icon">
        <Icon name="people" /> {translate(TEXTS.booking.capacity, { count: room.capacity })}
      </p>
      <h3>{day ? formatDay(day) : translate(TEXTS.booking.chooseDay)}</h3>
      <DayTimeline meetings={meetings} chosenTime={start === null ? null : { start, end }} />
      {meetings.length === 0 ? (
        <p className="muted">{translate(TEXTS.booking.nothingBooked)}</p>
      ) : (
        <ul className="meetings">
          {meetings.map((meeting) => (
            <li key={meeting.id}>
              <time>
                {formatTime(meeting.start)}–{formatTime(meeting.end)}
              </time>{" "}
              {getMeetingTitle(meeting.title, translate)}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

function TimeFields({ slots }) {
  const translate = useTranslate();
  const { starts, start, setStart, ends, end, setEnd } = slots;
  const isDayFull = start === null;
  const emptyOption = <option value="">—</option>;
  return (
    <div className="field-row">
      <Field
        id="start"
        label={translate(TEXTS.booking.from)}
        as="select"
        value={start ?? ""}
        disabled={isDayFull}
        onChange={(event) => setStart(Number(event.target.value))}
      >
        {isDayFull && emptyOption}
        {starts.map((time) => (
          <option key={time} value={time}>
            {formatTime(time)}
          </option>
        ))}
      </Field>
      <Field
        id="end"
        label={translate(TEXTS.booking.to)}
        as="select"
        value={end ?? ""}
        disabled={isDayFull}
        onChange={(event) => setEnd(Number(event.target.value))}
      >
        {isDayFull && emptyOption}
        {ends.map((time) => (
          <option key={time} value={time}>
            {formatTime(time)} ({formatDuration(time - start)})
          </option>
        ))}
      </Field>
    </div>
  );
}

function FormMessage({ children }) {
  return (
    <p className="error" role="alert">
      {children}
    </p>
  );
}

function BookingForm({ room, slots, onClose, onBooked }) {
  const translate = useTranslate();
  const showToast = useToast();
  const [title, setTitle] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const { day, setDay, start, end } = slots;
  const isDayFull = start === null;
  const messages = describeFormErrors(error, translate);
  const timeMessage = messages.time ?? messages.room;

  async function book(event) {
    event.preventDefault();
    if (isSaving || isDayFull) return;
    setIsSaving(true);
    setError(null);
    try {
      await api.createEvent({
        title,
        meetingLink,
        roomId: room.id,
        start: fromOfficeTime(day, start),
        end: fromOfficeTime(day, end),
      });
      showToast(
        translate(TEXTS.booking.done, {
          room: getRoomTitle(room, translate),
          day: formatDay(day),
          start: formatTime(start),
          end: formatTime(end),
        }),
      );
      onBooked();
    } catch (failure) {
      setError(failure);
      setIsSaving(false);
      slots.reload(); // Someone may have just taken the slot.
    }
  }

  return (
    <form onSubmit={book} noValidate>
      <Field
        id="subject"
        label={translate(TEXTS.booking.subject)}
        placeholder={translate(TEXTS.booking.subjectPlaceholder)}
        value={title}
        maxLength={80}
        autoComplete="off"
        autoFocus
        onChange={(event) => setTitle(event.target.value)}
        error={messages.title}
      />
      <Field
        id="day"
        label={translate(TEXTS.map.day)}
        type="date"
        value={day}
        min={getToday()}
        max={addDays(getToday(), MAX_DAYS_AHEAD)}
        onChange={(event) => setDay(event.target.value)}
      />
      <TimeFields slots={slots} />
      {timeMessage && <FormMessage>{timeMessage}</FormMessage>}
      {isDayFull && day && <FormMessage>{translate(TEXTS.booking.noTimeLeft)}</FormMessage>}
      <Field
        id="meeting-link"
        label={translate(TEXTS.booking.meetingLink)}
        type="url"
        inputMode="url"
        placeholder="https://zoom.us/j/…"
        value={meetingLink}
        autoComplete="off"
        onChange={(event) => setMeetingLink(event.target.value)}
        error={messages.meetingLink}
      />
      {messages.form && <FormMessage>{messages.form}</FormMessage>}
      {slots.error && !messages.form && <FormMessage>{describeError(slots.error, translate)}</FormMessage>}
      <div className="actions">
        <button type="button" className="button secondary" onClick={onClose}>
          {translate(TEXTS.booking.cancel)}
        </button>
        <button type="submit" className="button" disabled={isSaving || isDayFull}>
          {translate(isSaving ? TEXTS.booking.submitting : TEXTS.booking.submit)}
        </button>
      </div>
    </form>
  );
}

export default function BookingDialog({ room, initialDay, initialStart, onClose, onBooked }) {
  const translate = useTranslate();
  const slots = useFreeSlots(room.id, initialDay, initialStart);
  const title = translate(TEXTS.booking.title, { room: getRoomTitle(room, translate) });
  return (
    <Dialog title={title} onClose={onClose} isWide>
      <div className="booking">
        <RoomDetails room={room} slots={slots} />
        <BookingForm room={room} slots={slots} onClose={onClose} onBooked={onBooked} />
      </div>
    </Dialog>
  );
}
