import React from "react";
import Footer from "../components/Footer";
import EventCalendar from "../components/EventCalendar";
import Nav from "../components/Rooms-nav";
import "../stylesheets/calendar.css";
import { useState, useEffect } from "react";

function Calendar() {
    let [eventss, setEvents] = useState();

    useEffect(() => {
        fetch(`http://localhost:5000/events`)
            .then((response) => response.json())
            .then((data) => setEvents(data));
    }, []);

    return (
        <>
            <Nav />
            <div className="orden">
                <div className="calendario">
                    <EventCalendar eventss={eventss} />
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Calendar;
