import { TEXTS } from "./i18n/texts";

// Place of each room on the map. The origins and the shapes use the same coordinates as the walls
// (office-walls.svg), so they fit together at any size.
export const ROOM_SHAPES = {
  Room01: { x: 92.32, y: 208.75, outline: "M0 0H32.85V17.57H0Z", label: { x: 16.4, y: 8.8 } },
  Room02: { x: 189.18, y: 1.5, outline: "M0 0H53.45V76.23H0Z", label: { x: 26.7, y: 38 } },
  Room03: {
    x: 125.17,
    y: 208.75,
    outline: "M0 0V17.57L15.49 24 38.13 11.62A11.62 11.62 0 0 0 26.51 0Z",
    label: { x: 17, y: 10.5 },
  },
  Room04: {
    x: 1.5,
    y: 329.14,
    outline: "M0 0H122.23V54H113.89V71.06H71V54L0 53.91Z",
    label: { x: 61, y: 28 },
  },
  Room05: { x: 1.5, y: 250.88, outline: "M0 0V78.26H53.98V10.34H28.91L29.04 0Z", label: { x: 27, y: 44 } },
  Room06: { x: 189.18, y: 145.65, outline: "M0 0H53.45V45.49H0Z", label: { x: 26.7, y: 22.7 } },
};

export const ROOM_TYPE_COLORS = { meeting: "#fee3e8", canteen: "#c7f3ff", lactation: "#caffdf" };
const SPECIAL_ROOMS = { Room05: "canteen", Room06: "lactation" };

/** Adds to a room of the API what the interface needs: number, type and color. */
export function decorateRoom(room) {
  const type = SPECIAL_ROOMS[room.name] ?? "meeting";
  return { ...room, type, number: room.name.replace(/\D/g, ""), color: ROOM_TYPE_COLORS[type] };
}

export function getRoomTitle(room, translate) {
  if (room.type !== "meeting") return translate(TEXTS.roomTypes[room.type]);
  return translate(TEXTS.rooms.numbered, { number: room.number });
}

export function getRoomDescription(room, translate) {
  const description = TEXTS.rooms[room.name];
  return description ? translate(description) : room.description;
}
