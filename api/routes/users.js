var express = require('express');
var router = express.Router();

// Get all users
router.get('/', async function(req, res, next) {
  try {
    const prisma = req.app.locals.prisma;
    const users = await prisma.user.findMany({
      include: {
        events: true
      }
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "error: " + err.message });
  }
});

module.exports = router;
