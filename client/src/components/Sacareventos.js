import React, { Component } from "react";
import { eventss } from "./Sacareventos.js";
import { useEffect, useState } from "react";

function Events() {
    let [eventss, setEvents] = useState();
    let [date, selectedDate] = useState();
    useEffect(() => {
        fetch(`http://localhost:5000/events`)
            .then((response) => response.json())
            .then((data) => setEvents(data));
    }, []);
    console.log(eventss);
}

export default Events;
