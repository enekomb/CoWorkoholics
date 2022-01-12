const express = require("express");
const router = express.Router();

router.get("/", function (request, response) {
    let db = request.app.locals.db;
    db.collection("events")
        .find()
        .toArray(function (err, datos) {
            if (err != undefined) {
                console.log(err);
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
                console.log(err);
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
            console.log(err);
            res.send({ mensaje: "error: db no cargada" });
        } else {
            console.log(datos);
            console.log("Event register complete");
            res.send({ mensaje: "Usuario registrado correctamente" });
        }
    });
});
router.delete("/", function (req, res) {
    //mostrar perfiles
    let db = req.app.locals.db;
    let toInsert = req.body;
    db.collection("events").deleteOne(toInsert, function (err, datos) {
        if (err != undefined) {
            console.log(err);
            res.send({ mensaje: "error: db no cargada" });
        } else {
            // console.log(datos);
            console.log("productos mostrados");
            res.send({ mensaje: "Usuario registrado correctamente" });
        }
    });
});

module.exports = router;
