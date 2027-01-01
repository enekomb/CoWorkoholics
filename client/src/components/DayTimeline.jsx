import { CLOSING_TIME, OPENING_TIME } from "../officeTime";

const HOUR_LABELS = [8, 11, 14, 17, 20];

function getPosition({ start, end }) {
  const openMinutes = CLOSING_TIME - OPENING_TIME;
  return {
    left: `${((start - OPENING_TIME) / openMinutes) * 100}%`,
    width: `${((end - start) / openMinutes) * 100}%`,
  };
}

/** Bar with the busy times of a room during the day and, above them, the chosen one. */
export default function DayTimeline({ meetings, chosenTime }) {
  return (
    <div className="timeline" aria-hidden="true">
      <div className="timeline-track">
        {meetings.map((meeting) => (
          <span key={meeting.id} className="taken" style={getPosition(meeting)} />
        ))}
        {chosenTime && <span className="chosen" style={getPosition(chosenTime)} />}
      </div>
      <div className="timeline-hours">
        {HOUR_LABELS.map((hour) => (
          <span key={hour}>{hour}:00</span>
        ))}
      </div>
    </div>
  );
}
