import { useState } from "react";
import { api } from "../api";
import { describeError } from "../errorTexts";
import { TEXTS, getMeetingTitle } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { formatDay, formatTimeOf, toOfficeTime } from "../officeTime";
import { getRoomTitle } from "../rooms";
import Dialog from "./Dialog";
import Icon from "./Icon";
import { useToast } from "./Toast";

/** 2026-01-15T08:30:00.000Z → 20260115T083000Z */
function formatGoogleDate(date) {
  return new Date(date).toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function createGoogleCalendarLink(event, title, roomTitle) {
  const parameters = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${formatGoogleDate(event.start)}/${formatGoogleDate(event.end)}`,
    location: `worköholics, ${roomTitle}`,
    details: event.meetingLink ?? "",
  });
  return `https://calendar.google.com/calendar/render?${parameters}`;
}

function CancelConfirmation({ event, onKeep, onCancelled }) {
  const translate = useTranslate();
  const showToast = useToast();
  const [isCancelling, setIsCancelling] = useState(false);

  async function cancelEvent() {
    setIsCancelling(true);
    try {
      await api.cancelEvent(event.id);
      showToast(translate(TEXTS.event.cancelled));
      onCancelled();
    } catch (error) {
      showToast(describeError(error, translate), "error");
      setIsCancelling(false);
    }
  }

  return (
    <div className="confirmation" role="alert">
      <p>{translate(TEXTS.event.confirmCancel)}</p>
      <div className="actions">
        <button type="button" className="button secondary" onClick={onKeep} disabled={isCancelling}>
          {translate(TEXTS.event.keep)}
        </button>
        <button type="button" className="button danger" onClick={cancelEvent} disabled={isCancelling}>
          {translate(isCancelling ? TEXTS.event.cancelling : TEXTS.event.confirm)}
        </button>
      </div>
    </div>
  );
}

function describeOrganiser({ isMine, organiser }, translate) {
  if (isMine) return translate(TEXTS.event.organisedByYou);
  if (!organiser) return translate(TEXTS.event.organisedByVisitor);
  return translate(TEXTS.event.organisedBy, { name: organiser.name });
}

export default function EventDialog({ event, onClose, onCancelled }) {
  const translate = useTranslate();
  const [isConfirming, setIsConfirming] = useState(false);
  const title = getMeetingTitle(event.title, translate);
  const roomTitle = getRoomTitle(event.room, translate);
  const organiser = describeOrganiser(event, translate);

  return (
    <Dialog title={title} onClose={onClose}>
      <ul className="event-details">
        <li>
          <Icon name="clock" /> {formatDay(toOfficeTime(event.start).day)}, {formatTimeOf(event.start)}–
          {formatTimeOf(event.end)}
        </li>
        <li>
          <Icon name="pin" /> {roomTitle}
        </li>
        <li>
          <Icon name="people" /> {organiser}
        </li>
      </ul>
      <div className="event-links">
        {event.meetingLink && (
          <a className="button" href={event.meetingLink} target="_blank" rel="noopener noreferrer">
            <Icon name="video" /> {translate(TEXTS.event.join)}
          </a>
        )}
        <a
          className="button secondary"
          href={createGoogleCalendarLink(event, title, roomTitle)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="calendar" /> {translate(TEXTS.event.addToGoogle)}
        </a>
        {event.isMine && !isConfirming && (
          <button type="button" className="button danger" onClick={() => setIsConfirming(true)}>
            <Icon name="trash" /> {translate(TEXTS.event.cancel)}
          </button>
        )}
      </div>
      {isConfirming && (
        <CancelConfirmation event={event} onKeep={() => setIsConfirming(false)} onCancelled={onCancelled} />
      )}
    </Dialog>
  );
}
