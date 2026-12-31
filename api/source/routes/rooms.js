const express = require("express");
const { catchErrors } = require("../http");

const router = express.Router();

router.get(
  "/",
  catchErrors(async (request, response) => {
    const rooms = await request.app.locals.database.room.findMany({
      select: { id: true, name: true, capacity: true, description: true },
      orderBy: { name: "asc" },
    });
    response.json(rooms);
  }),
);

module.exports = router;
