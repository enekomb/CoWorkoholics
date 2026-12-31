import { useCallback, useMemo, useState } from "react";
import { api } from "./api";
import {
  CLOSING_TIME,
  MAX_MEETING_MINUTES,
  SLOT_MINUTES,
  addDays,
  findFirstSlot,
  fromOfficeTime,
  listMeetings,
  listSlots,
} from "./officeTime";
import useLoadedData from "./useLoadedData";

const NO_EVENTS = [];
const DEFAULT_LENGTH = 60;

function listFreeStarts(day, meetings) {
  const firstSlot = day ? findFirstSlot(day) : null;
  if (firstSlot === null) return [];
  const isFree = (time) => !meetings.some(({ start, end }) => time >= start && time < end);
  return listSlots(firstSlot, CLOSING_TIME - SLOT_MINUTES).filter(isFree);
}

/** The wanted time if it is free; otherwise, the next free one, or the first of the day. */
function chooseStart(freeStarts, wantedStart) {
  return freeStarts.find((time) => time >= wantedStart) ?? freeStarts[0] ?? null;
}

/** A meeting ends, at the latest, when the next one starts or the office closes. */
function findLatestEnd(start, meetings) {
  const nextMeeting = meetings.find((meeting) => meeting.start > start);
  return Math.min(CLOSING_TIME, start + MAX_MEETING_MINUTES, nextMeeting?.start ?? CLOSING_TIME);
}

/** Times at which a room can be booked, and the ones chosen by the visitor. */
export default function useFreeSlots(roomId, initialDay, initialStart) {
  const [day, setDay] = useState(initialDay);
  const [wantedStart, setWantedStart] = useState(initialStart);
  const [wantedLength, setWantedLength] = useState(DEFAULT_LENGTH);

  const loadEvents = useCallback(async () => {
    if (!day) return NO_EVENTS;
    return api.fetchEvents(fromOfficeTime(day, 0), fromOfficeTime(addDays(day, 1), 0));
  }, [day]);
  const { data, error, reload } = useLoadedData(loadEvents);
  const meetings = useMemo(() => listMeetings(data ?? NO_EVENTS, roomId, day), [data, roomId, day]);

  const starts = listFreeStarts(day, meetings);
  const start = chooseStart(starts, wantedStart);
  const latestEnd = start === null ? null : findLatestEnd(start, meetings);
  const ends = start === null ? [] : listSlots(start + SLOT_MINUTES, latestEnd);
  const end = start === null ? null : Math.min(start + wantedLength, latestEnd);

  return {
    day,
    setDay,
    meetings,
    starts,
    start,
    setStart: setWantedStart,
    ends,
    end,
    setEnd: (newEnd) => setWantedLength(newEnd - start),
    error,
    reload,
  };
}
