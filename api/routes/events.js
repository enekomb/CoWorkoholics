const express = require("express");
const router = express.Router();

// Get all events
router.get("/", async function (request, response) {
    try {
        const prisma = request.app.locals.prisma;
        const events = await prisma.event.findMany({
            include: {
                user: true,
                roomObj: true
            }
        });
        response.json(events);
    } catch (err) {
        response.status(500).json({ message: "error: " + err.message });
    }
});

// Get current events (events happening now)
router.get("/now", async function (request, response) {
    try {
        const prisma = request.app.locals.prisma;
        const now = new Date();
        
        const events = await prisma.event.findMany({
            where: {
                start: {
                    lte: now
                },
                end: {
                    gte: now
                }
            },
            include: {
                user: true,
                roomObj: true
            }
        });
        response.json(events);
    } catch (err) {
        response.status(500).json({ message: "error: " + err.message });
    }
});

// Create a new event
router.post("/", async function (req, res) {
    try {
        const prisma = req.app.locals.prisma;
        const eventData = req.body;
        
        const newEvent = await prisma.event.create({
            data: {
                title: eventData.title || "Meeting",
                start: new Date(eventData.start),
                end: new Date(eventData.end),
                room: eventData.room,
                zoom: eventData.zoom || null,
                roomId: eventData.roomId ? parseInt(eventData.roomId) : null,
                userId: eventData.userId ? parseInt(eventData.userId) : null
            }
        });
        
        res.json({ message: "Event registered successfully", event: newEvent });
    } catch (err) {
        res.status(500).json({ message: "error: database not loaded - " + err.message });
    }
});

// Delete an event
router.delete("/", async function (req, res) {
    try {
        const prisma = req.app.locals.prisma;
        const { id } = req.body;
        
        await prisma.event.delete({
            where: {
                id: parseInt(id)
            }
        });
        
        res.json({ message: "Event deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "error: database not loaded - " + err.message });
    }
});

module.exports = router;
