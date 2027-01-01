import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import walls from "../images/office-walls.svg";
import { ROOM_SHAPES, getRoomTitle } from "../rooms";

function RoomShape({ room, isActive, onHover, onSelect }) {
  const translate = useTranslate();
  const { x, y, outline, label } = ROOM_SHAPES[room.name];
  const accessibleName = room.isBusy ? TEXTS.map.bookBusyRoom : TEXTS.map.bookFreeRoom;
  const classNames = ["room", room.isBusy && "busy", isActive && "active"].filter(Boolean).join(" ");

  /** An SVG shape is not a real button: it has to answer to the keyboard by itself. */
  function selectWithKeyboard(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    onSelect(room);
  }

  return (
    <g
      transform={`translate(${x} ${y})`}
      role="button"
      tabIndex={0}
      aria-label={translate(accessibleName, { room: getRoomTitle(room, translate) })}
      className={classNames}
      onClick={() => onSelect(room)}
      onKeyDown={selectWithKeyboard}
      onMouseEnter={() => onHover(room.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(room.id)}
      onBlur={() => onHover(null)}
    >
      <path d={outline} fill={room.isBusy ? "url(#busy-stripes)" : room.color} />
      <text x={label.x} y={label.y}>
        {room.number}
      </text>
    </g>
  );
}

export default function RoomMap({ rooms, activeRoomId, onHover, onSelect }) {
  const translate = useTranslate();
  return (
    <svg className="plan" viewBox="0 0 244.13 401.7" role="group" aria-label={translate(TEXTS.map.officeMap)}>
      <defs>
        <pattern
          id="busy-stripes"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="5" height="5" fill="#3a1620" />
          <rect width="1.6" height="5" fill="#ff5c7a" />
        </pattern>
      </defs>
      {rooms
        .filter((room) => ROOM_SHAPES[room.name])
        .map((room) => (
          <RoomShape
            key={room.id}
            room={room}
            isActive={activeRoomId === room.id}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}
      <image href={walls} width="244.13" height="401.7" className="walls" />
    </svg>
  );
}
