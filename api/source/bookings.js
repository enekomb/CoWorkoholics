/** Two meetings clash when each one starts before the other ends. */
function findOverlap(database, { roomId, start, end }, include) {
  return database.event.findFirst({ where: { roomId, start: { lt: end }, end: { gt: start } }, include });
}

// Bookings are processed one by one: checking that the room is free and saving are a single step,
// so two people cannot take the same slot at the same time.
let lastBooking = Promise.resolve();

function waitForTurn(task) {
  const result = lastBooking.then(task);
  lastBooking = result.catch(() => {});
  return result;
}

/** Saves the booking and returns it as `event`, or returns the meeting it clashes with as `clash`. */
function bookIfFree(database, booking, include) {
  return waitForTurn(async () => {
    const clash = await findOverlap(database, booking, include);
    if (clash) return { clash };
    return { event: await database.event.create({ data: booking, include }) };
  });
}

module.exports = { findOverlap, bookIfFree };
