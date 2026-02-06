const express = require('express');
const router = express.Router();

router.get("/", function (request, response) {
    let db = request.app.locals.db;
    db.collection("rooms")
        .find()
        .toArray(function (err, datos) {
            if (err != undefined) {
                response.send({ mensaje: "error: " + err });
            } else {
                response.send(datos);
            }
        });
});

module.exports = router;