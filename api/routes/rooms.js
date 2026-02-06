const express = require('express');
const router = express.Router();

// Get all rooms
router.get("/", async function (request, response) {
    try {
        const prisma = request.app.locals.prisma;
        const rooms = await prisma.room.findMany({
            include: {
                events: true
            }
        });
        response.json(rooms);
    } catch (err) {
        response.status(500).json({ message: "error: " + err.message });
    }
});

module.exports = router;