const express = require("express");
const router = express.Router();

router.get("/", function (request, response) {
    let db = request.app.locals.db;
    db.collection("events")
        .find()
        .toArray(function (err, datos) {
            if (err != undefined) {
                response.send({ mensaje: "error: " + err });
            } else {
                response.send(datos);
            }
        });
});
router.get("/now", function (request, response) {
    let db = request.app.locals.db;
    let now =  new Date();
    now=`${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}T${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
    db.collection("events")
        .find({
            start: {
                $lte: now
            },
            end: {
                $gte:  now
            }
        })
        .toArray(function (err, datos) {
            if (err != undefined) {
                response.send({ mensaje: "error: " + err });
            } else {
                response.send(datos);
            }
        });
});

router.post("/", function (req, res) {
    let db = req.app.locals.db;
    let toInsert = req.body;
    db.collection("events").insertOne(toInsert, function (err, datos) {
        if (err != undefined) {
            res.send({ message: "error: database not loaded" });
        } else {
            res.send({ message: "Event registered successfully" });
        }
    });
});
router.delete("/", function (req, res) {
    let db = req.app.locals.db;
    let toDelete = req.body;
    db.collection("events").deleteOne(toDelete, function (err, datos) {
        if (err != undefined) {
            res.send({ message: "error: database not loaded" });
        } else {
            res.send({ message: "Event deleted successfully" });
        }
    });
});

module.exports = router;
