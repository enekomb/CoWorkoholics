import React from "react";
import { useState, useEffect } from "react";
import "../App.css";
import { DatePickerComponent } from "@syncfusion/ej2-react-calendars";
import { TimePickerComponent } from "@syncfusion/ej2-react-calendars";
import swal from "sweetalert";
import "../stylesheets/buttons.css";

function Events({ room }) {
    const [inDate, changeInDate] = useState(new Date());
    const [inHour, changeInHour] = useState(new Date("HH:mm"));
    const [outDate, changeOutDate] = useState(new Date());
    let [subject, setSubject] = useState("");
    let [zoom, setZoom] = useState("");

    const [outHour, changeOutHour] = useState(new Date("HH:mm"));

    function takeEvent() {
        let usuario = localStorage.getItem("user");
        usuario = JSON.parse(usuario);
        let mesIn = "";
        let numMesIn = "";
        if (inDate.value !== undefined) {
            numMesIn = parseInt(inDate.value.getMonth() + 1);
        }


        if (numMesIn.toString().length < 2) {
            mesIn = "0" + numMesIn;
        } else {
            mesIn = numMesIn;
        }
        let DayIn = "";
        let numDayIn = "";
        if (inDate.value !== undefined) {
            numDayIn = inDate.value.getDate();
            if (numDayIn.toString().length < 2) {
                DayIn = "0" + numDayIn;

            } else {
                DayIn = numDayIn;
            }
        }

        let Hour = "";
        let numHour = "";
        if (inHour.value !== undefined) {
            numHour = inHour.value.getHours();

            if (numHour.toString().length < 2) {
                Hour = "0" + numHour;
            } else {
                Hour = numHour;
            }
        }
        let Minute = "";
        let numMinute;
        if (inHour.value !== undefined) {
            numMinute = inHour.value.getMinutes();

            if (numMinute.toString().length < 2) {
                Minute = "0" + numMinute;
            } else {
                Minute = numMinute;
            }
        }
        let Second = "";
        let numSecond;
        if (inHour.value !== undefined) {
            numSecond = inHour.value.getSeconds();

            if (numSecond.toString().length < 2) {
                Second = "0" + numSecond;
            } else {
                Second = numSecond;
            }
        }
        let outHouur = "";

        let numoutHour;
        if (outHour.value !== undefined) {
            numoutHour = outHour.value.getHours();

            if (numoutHour.toString().length < 2) {
                outHouur = "0" + numoutHour;
            } else {
                outHouur = numoutHour;
            }
        }
        let outMinute = "";

        let numoutMinute;
        if (outHour.value !== undefined) {
            numoutMinute = outHour.value.getMinutes();

            if (numoutMinute.toString().length < 2) {
                outMinute = "0" + numoutMinute;
            } else {
                outMinute = numoutMinute;
            }
        }
        let eventInPost;
        let eventOutPost;
        if (inDate.value !== undefined) {
            eventInPost = `${inDate.value.getFullYear()}-${mesIn}-${DayIn}T${Hour}:${Minute}:${Second}`;

            eventOutPost = `${inDate.value.getFullYear()}-${mesIn}-${DayIn}T${outHouur}:${outMinute}:${Second}`;
            changeInDate(eventInPost);
            changeOutDate(eventOutPost);
        }

        addDB(eventInPost, eventOutPost, usuario);
    }
    function addDB(eventInPost, eventOutPost, usuario, mesIn, DayIn, Hour) {
        if (
            subject === "" ||
            mesIn === "" ||
            DayIn === "" ||
            Hour === "" ||
            eventInPost === ""
        ) {
            swal("Something was wrong!", "The title is required !", "error");
        } else {
            let objToBody = {
                title: subject,
                zoom: zoom,
                start: eventInPost,
                end: eventOutPost,
                name: usuario.name,
                email: usuario.email,
                room: room
            };

            let body = JSON.stringify(objToBody);

            fetch(`http://localhost:5000/events`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: body,
            })
                .then(function (response) {
                    return response.json();
                })
                .then(function (response) {
                    swal(
                        "Good job!",
                        "Your book has been registered !",
                        "success"
                    );
                    window.location.href = "http://localhost:3000/map";
                });
        }
    }

    return (
        <>
            <div>
                <h2>Room booking</h2>
                <input
                    className="input-map"
                    type="text"
                    placeholder="Meeting subject"
                    onChange={(e) => {
                        setSubject(e.target.value);
                    }}
                />
                <input
                    className="input-map"
                    type="text"
                    placeholder="Meeting ZOOM URL"
                    onChange={(e) => {
                        setZoom(e.target.value);
                    }}
                />
                <h2>Select check-in date</h2>
                <DatePickerComponent
                    value={inDate.value}
                    onChange={changeInDate}
                    format="yyy-MM-dd"
                    placeholder="Choose the start date!"
                    min={Date(inDate)}
                ></DatePickerComponent>
                <h3>Select check-in hour</h3>
                <TimePickerComponent
                    value={inHour.value}
                    onChange={changeInHour}
                    format="HH:mm"
                    placeholder="Choose the start hour!"
                    min={new Date("9/6/2017 8:00")}
                    max={new Date("9/6/2017 17:30")}
                ></TimePickerComponent>
                <h3>Select check-out hour</h3>

                <TimePickerComponent
                    value={outHour.value}
                    onChange={changeOutHour}
                    format="HH:mm"
                    placeholder="Choose the out hour!"
                    min={new Date("9/6/2017 8:00")}
                    max={new Date("9/6/2017 17:30")}
                ></TimePickerComponent>

                <button id="button-insert-event" onClick={takeEvent}>Insert Event</button>
            </div>
        </>
    );
}

export default Events;
