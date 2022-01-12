import "../App.css";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import Modal from "react-modal";
import { useState } from "react";
import icono from "../images/icons/goocalendar.png";
import icono1 from "../images/icons/zoom.png";
import icono3 from "../images/icons/bush.png";
import icono2 from "../images/icons/mail.png";
import "../stylesheets/home-content.css";
import swal from "sweetalert";

function Calendar({ eventss }) {
    let [modal, setModal] = useState(false);
    let [title, setTitle] = useState("");
    let [name, setName] = useState("");
    let [email, setEmail] = useState("");
    let [start, setStart] = useState();
    let [end, setEnd] = useState("");
    let [zoom, setZoom] = useState("");
    let [id, setId] = useState("");
    let [gocal, setGocal] = useState("");

    function openModa(eventClickInfo) {
        setModal(true);
        setTitle(eventClickInfo.event._def.title);
        setName(eventClickInfo.event.extendedProps.name);
        setEmail(eventClickInfo.event.extendedProps.email);
        console.log(eventClickInfo.event._instance.range.start);
        setStart(eventClickInfo.event._instance.range.start.toString());
        setEnd(eventClickInfo.event._instance.range.end.toString());
        setZoom((eventClickInfo.event.extendedProps.zoom));
        setId(eventClickInfo.event.extendedProps.id);

        console.log(eventClickInfo.event);
    }
    function closeModal() {
        setModal(false);
    }

    function zzoomm() {
        window.open(zoom);
    }
    function googlecal() {
        window.open(
            "https://calendar.google.com/event?action=TEMPLATE&tmeid=M2xnbHNmam02dDhkaWFmZTluNjRoczJjYmIgYWxleGFuZGVydXJpYXJ0QG0&tmsrc=alexanderuriart%40gmail.com"
        );
    }
    function emailto() {
        window.open(`mailto:${email}`);
    }
    function deleteEvent() {
        let objToBody = { id: id };
        console.log(id);

        let body = JSON.stringify(objToBody);

        fetch("http://localhost:5000/events", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: body,
        })
            .then(function (response) {
                console.log("primera .then de INSERT PRODUCTOS");
                return response.json();
            })
            .then(function (res) {
                console.log("Segunda .then de INSERT PRODUCTOS: " + res);
            })
            .then(swal("Good job!", "Your book has been deleted !", "success"));
                 window.location.href = "http://localhost:3000/calendar";
    }

    const customStyles = {
        overlay: {
            zIndex: 2,
        },

        content: {
            borderRadius: "50px",
            top: "35%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            width: "60%",
            height: "60%",
            backgroundColor: "gray",
            transform: "translate(-40%, -10%)",
            backgroundColor: "rgba(128, 128, 128, 0.603)",
        },
    };

    return (
        <>
            <FullCalendar
                backgroundColor="white"
                initialView="dayGridMonth"
                events={eventss}
                eventClick={openModa}
                plugins={[dayGridPlugin]}
                editable={true}
                selectable={true}
                eventDisplay={"Descripcion"}
                titleFormat={[
                    {
                        month: "numeric",
                    },
                ]}
            />
            <Modal
                style={customStyles}
                isOpen={modal}
                onRequestClose={closeModal}
            >
                <button class="close-button" onClick={closeModal}>
                    close
                </button>
                <h1>Event: {title}</h1>
                <br></br>
                <p>
                    The meeting organizer is {name} and the meeting is from{" "}
                    <br></br>
                    {start} to
                    <br></br>
                    {end}
                </p>

                <div className="cuadros">
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "Space-around",
                        }}
                    >
                        <div className="icons">
                            <div>
                                <img
                                    onClick={googlecal}
                                    src={icono}
                                    alt=""
                                    className="contentImage"
                                />
                            </div>
                        </div>
                        <div className="icons">
                            <div>
                                <img
                                    onClick={zzoomm}
                                    src={icono1}
                                    alt=""
                                    className="contentImage"
                                />
                            </div>
                        </div>

                        <div className="icons">
                            <div>
                                <img
                                    onClick={emailto}
                                    src={icono2}
                                    alt=""
                                    className="contentImage"
                                />
                            </div>
                        </div>

                        <div className="icons">
                            <div>
                                <img
                                    onClick={deleteEvent}
                                    src={icono3}
                                    alt=""
                                    className="contentImage"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    );
}

export default Calendar;
