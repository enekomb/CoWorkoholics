import Nav from "../components/Rooms-nav";
import Footer from "../components/Footer";
import "../stylesheets/rooms-map.css";
import "../stylesheets/buttons.css";
import { useState, useEffect } from "react";
import mapEsqueleto from "../images/Mapa-worko/mapEsqueleto.svg";
import Modal from "react-modal";
import Events from "./events";

function Map() {
  let [roomAzul, setRoomAzul] = useState(false);
  let [roomRosaArriba, setRoomRosaArriba] = useState(false);
  let [roomRosaDerecha, setRoomRosaDerecha] = useState(false);
  let [roomRosaGrande, seRoomRosaGrande] = useState(false);
  let [roomRosaIzquierda, setRoomRosaIzquierda] = useState(false);
  let [roomVerde, setRoomVerde] = useState(false);
  let [rooms, setRooms] = useState("");

  //Azul
  function openModalAzul() {
    setRoomAzul(true);
  }
  function closeModalAzul() {
    setRoomAzul(false);
  }
  //Rosa Arriba
  function openModalRosaArriba() {
    setRoomRosaArriba(true);
  }
  function closModalRosaArriba() {
    setRoomRosaArriba(false);
  }
  //Rosa Derecha
  function openModalRoomRosaDerecha() {
    setRoomRosaDerecha(true);
  }
  function closeModalRoomRosaDerecha() {
    setRoomRosaDerecha(false);
  }
  //Rosa Grande
  function openModalRoomRosaGrande() {
    seRoomRosaGrande(true);
  }
  function closeModalRoomRosaGrande() {
    seRoomRosaGrande(false);
  }
  //Rosa izquierda
  function openModalRoomRosaIzquierda() {
    setRoomRosaIzquierda(true);
  }
  function closeModalRoomRosaIzquierda() {
    setRoomRosaIzquierda(false);
  }
  //Verde
  function openModalVerde() {
    setRoomVerde(true);
  }
  function closeModalVerde() {
    setRoomVerde(false);
  }
  useEffect(() => {
    fetch(`http://localhost:5000/rooms`)
      .then((response) => response.json())
      .then((data) => setRooms(data));
  }, []);
  const customStyles = {
    content: {
      display: "flex",
      justifyContent: "space-between",
      borderRadius: "50px",
      top: "35%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      zIndex: "10000",
      marginRight: "-50%",
      width: "60%",
      transform: "translate(-40%, -10%)",
      backgroundColor: "rgba(128, 128, 128, 0.603)"
    },
  };
  return (
    <>
      <Nav />
      <div className="cosas">
        <div className="mapContainer">
          <div className="map">
            <img className="mapEsqueleto" src={mapEsqueleto} alt="" />
            <svg
              onClick={openModalAzul}
              className="room roomAzul"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 53.98 78.26"
            >
              <defs></defs>
              <title>Recurso 3</title>
              <g id="Capa_2" data-name="Capa 2">
                <g id="Capa_7" data-name="Capa 7">
                  <polygon
                    className="cls-1"
                    points="0 0 0 78.25 53.98 78.25 53.98 10.34 28.91 10.34 29.04 0 0 0"
                  />
                </g>
              </g>
            </svg>
            <svg
              onClick={openModalRosaArriba}
              className="room roomRosa roomRosaArriba"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 53.45 76.23"
            >
              <defs></defs>
              <title>Recurso 7</title>
              <g id="Capa_2" data-name="Capa 2">
                <g id="Capa_3" data-name="Capa 3">
                  <rect className="cls-1" width="53.45" height="76.23" />
                </g>
              </g>
            </svg>
            <svg
              onClick={openModalRoomRosaDerecha}
              className="room roomRosa roomRosaDerecha"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 38.13 24.04"
            >
              <defs></defs>
              <title>Recurso 4</title>
              <g id="Capa_2" data-name="Capa 2">
                <g id="Capa_6" data-name="Capa 6">
                  <path
                    className="cls-1"
                    d="M0,0V17.57L15.49,24,38.13,11.62h0A11.62,11.62,0,0,0,26.51,0Z"
                  />
                </g>
              </g>
            </svg>
            <svg
              onClick={openModalRoomRosaGrande}
              className="room roomRosa roomRosaGrande"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 122.23 71.06"
            >
              <defs></defs>
              <title>Recurso 5</title>
              <g id="Capa_2" data-name="Capa 2">
                <g id="Capa_5" data-name="Capa 5">
                  <polygon
                    className="cls-1"
                    points="0 0 122.23 0 122.23 54 113.89 54 113.89 71.06 71 71.06 71 54 0 53.91 0 0"
                  />
                </g>
              </g>
            </svg>
            <svg
              onClick={openModalRoomRosaIzquierda}
              className="room roomRosa roomRosaIzquierda"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32.85 17.57"
            >
              <defs></defs>
              <title>Recurso 6</title>
              <g id="Capa_2" data-name="Capa 2">
                <g id="Capa_4" data-name="Capa 4">
                  <rect className="cls-1" width="32.85" height="17.57" />
                </g>
              </g>
            </svg>
            <svg
              onClick={openModalVerde}
              className="room roomVerde"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 53.83 45.49"
            >
              <defs></defs>
              <title>Recurso 2</title>
              <g id="Capa_2" data-name="Capa 2">
                <g id="Capa_8" data-name="Capa 8">
                  <path className="cls-1" d="M0,0H53.45s.85,45.49,0,45.49H0Z" />
                </g>
              </g>
            </svg>
          </div>
        </div>
        <div className="text">
          <div>
            <h2>How to book any room</h2>
            <br></br>
            <p>.First click on the room you want to book</p>
            <p>.Then inserts the meeting's subject and Zoom URL</p>
            <p>
              .Later select the day and hour of entry and exit of the meeting
            </p>
            <p>.To conclude insert de event</p>
          </div>
          <div className="leyenda">
            <div className="leyenda-item">
              <div className="paleta azul"></div>
              <p>Canteen</p>
            </div>
            <div className="leyenda-item">
              <div className="paleta rosa"></div>
              <p>Meeting Rooms</p>
            </div>
            <div className="leyenda-item">
              <div className="paleta verde"></div>
              <p>Lactation Room</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <Modal
        style={customStyles}
        isOpen={roomAzul}
        onRequestClose={closeModalAzul}
      >
        <div>
          <button className="close-button" onClick={closeModalAzul}>
            Close
          </button>
          <h2>Room {rooms !== "" ? rooms[4].title : ""} info:</h2>
          <h3>Type {rooms !== "" ? rooms[4].department : ""}</h3>
          <h3>Size {rooms !== "" ? rooms[4].size : ""}</h3>
        </div>
        <Events room={rooms !== "" ? rooms[4].room : ""} />
      </Modal>
      <Modal
        style={customStyles}
        isOpen={roomRosaArriba}
        onRequestClose={closModalRosaArriba}
      >
        <div>
          <button className="close-button" onClick={closModalRosaArriba}>
            Close
          </button>
          <h2>Room {rooms !== "" ? rooms[1].title : ""} info:</h2>
          <h3>Type {rooms !== "" ? rooms[1].department : ""}</h3>
          <h3>Size {rooms !== "" ? rooms[1].size : ""}</h3>
        </div>
        <Events room={rooms !== "" ? rooms[1].room : ""} />
      </Modal>
      <Modal
        style={customStyles}
        isOpen={roomRosaDerecha}
        onRequestClose={closeModalRoomRosaDerecha}
      >
        <div>
          <button className="close-button" onClick={closeModalRoomRosaDerecha}>
            Close
          </button>
          <h2>Room {rooms !== "" ? rooms[2].title : ""} info:</h2>
          <h3>Type {rooms !== "" ? rooms[2].department : ""}</h3>
          <h3>Size {rooms !== "" ? rooms[2].size : ""}</h3>
        </div>
        <Events room={rooms !== "" ? rooms[2].room : ""} />
      </Modal>
      <Modal
        style={customStyles}
        isOpen={roomRosaGrande}
        onRequestClose={closeModalRoomRosaGrande}
      >
        <div>
          <button className="close-button" onClick={closeModalRoomRosaGrande}>
            Close
          </button>
          <h2>Room {rooms !== "" ? rooms[3].title : ""} info:</h2>
          <h3>Type {rooms !== "" ? rooms[3].department : ""}</h3>
          <h3>Size {rooms !== "" ? rooms[3].size : ""}</h3>
        </div>
        <Events room={rooms !== "" ? rooms[3].room : ""} />
      </Modal>
      <Modal
        style={customStyles}
        isOpen={roomRosaIzquierda}
        onRequestClose={closeModalRoomRosaIzquierda}
      >
        <div>
          <button className="close-button" onClick={closeModalRoomRosaIzquierda}>
            Close
          </button>
          <h2>Room {rooms !== "" ? rooms[0].title : ""} info:</h2>
          <h3>Type {rooms !== "" ? rooms[0].department : ""}</h3>
          <h3>Size {rooms !== "" ? rooms[0].size : ""}</h3>
        </div>
        <Events room={rooms !== "" ? rooms[0].room : ""} />
      </Modal>
      <Modal
        style={customStyles}
        isOpen={roomVerde}
        onRequestClose={closeModalVerde}
      >
        <div>
          <button className="close-button" onClick={closeModalVerde}>
            Close
          </button>
          <h2>Room {rooms !== "" ? rooms[5].title : ""} info:</h2>
          <h3>Type {rooms !== "" ? rooms[5].department : ""}</h3>
          <h3>Size {rooms !== "" ? rooms[5].size : ""}</h3>
        </div>
        <Events room={rooms !== "" ? rooms[5].room : ""} />
      </Modal>
    </>
  );
}

export default Map;
