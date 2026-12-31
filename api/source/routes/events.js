const express = require("express");
const { bookIfFree } = require("../bookings");
const { RequestError, catchErrors } = require("../http");
const { validateBooking } = require("../rules/validation");
const { isSampleUser } = require("../sample-data");
const { requireUser } = require("../session");

const MAX_EVENTS = 1000;
const MAX_PENDING_BOOKINGS = 10;
const PRIVATE_TITLE = "Private booking"; // The client translates it.
const INCLUDE_ORGANISER = { user: { select: { id: true, name: true, email: true } } };

const router = express.Router();
router.use(requireUser);

/** What a visitor writes is only for them: other people just see that the room is taken. */
function toPublicEvent(event, viewer) {
  const isMine = event.userId === viewer.id;
  const isReadable = isMine || isSampleUser(event.user);
  return {
    id: event.id,
    title: isReadable ? event.title : PRIVATE_TITLE,
    start: event.start,
    end: event.end,
    roomId: event.roomId,
    meetingLink: isReadable ? event.meetingLink : null,
    organiser: isReadable && event.user ? { name: event.user.name } : null,
    isMine,
  };
}

function parseOptionalDate(value) {
  if (value === undefined) return undefined;
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) throw new RequestError(400, "invalidRequest");
  return date;
}

router.get(
  "/",
  catchErrors(async (request, response) => {
    const from = parseOptionalDate(request.query.from);
    const to = parseOptionalDate(request.query.to);
    const events = await request.app.locals.database.event.findMany({
      where: { end: { gt: from }, start: { lt: to } },
      include: INCLUDE_ORGANISER,
      orderBy: { start: "asc" },
      take: MAX_EVENTS,
    });
    response.json(events.map((event) => toPublicEvent(event, request.user)));
  }),
);

router.post(
  "/",
  catchErrors(async (request, response) => {
    const { database } = request.app.locals;
    const { data, errors } = validateBooking(request.body);
    if (errors) throw new RequestError(400, "checkForm", { fields: errors });

    const room = await database.room.findUnique({ where: { id: data.roomId } });
    if (!room) throw new RequestError(404, "checkForm", { fields: { room: "unknownRoom" } });

    const pendingBookings = await database.event.count({
      where: { userId: request.user.id, end: { gt: new Date() } },
    });
    if (pendingBookings >= MAX_PENDING_BOOKINGS) throw new RequestError(409, "tooManyBookings");

    const booking = { ...data, roomName: room.name, userId: request.user.id };
    const { event, clash } = await bookIfFree(database, booking, INCLUDE_ORGANISER);
    if (clash) {
      throw new RequestError(409, "checkForm", {
        fields: { time: "alreadyBooked" },
        details: { title: toPublicEvent(clash, request.user).title },
      });
    }
    response.status(201).json(toPublicEvent(event, request.user));
  }),
);

router.delete(
  "/:id",
  catchErrors(async (request, response) => {
    const { database } = request.app.locals;
    const id = Number(request.params.id);
    const event = Number.isInteger(id) ? await database.event.findUnique({ where: { id } }) : null;
    if (!event) throw new RequestError(404, "bookingGone");
    if (event.userId !== request.user.id) throw new RequestError(403, "notTheOrganiser");
    await database.event.deleteMany({ where: { id, userId: request.user.id } });
    response.status(204).end();
  }),
);

module.exports = router;
