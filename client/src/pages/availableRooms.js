import Nav from "../components/Rooms-nav";
import Footer from "../components/Footer";
import "../stylesheets/availableRoom.css";
import "../stylesheets/buttons.css";
import { useState, useEffect } from "react";
import mapEsqueleto from "../images/Mapa-worko/mapEsqueleto.svg";

function AvailableRoom() {
  let [events, setEvents] = useState([]);


  useEffect(() => {
    fetch(`http://localhost:5000/events/now`)
      .then((response) => response.json())
      .then((data) => {
        let notAvailableRooms = data.filter((date)=>{
          
          return (date.room)
        })
        setEvents(notAvailableRooms)
      });
  }, []);

 function findInArray (array , string){
   let bool = false
      array.forEach(element => {
        if (element.room === string) {
          bool = true
        }
        
      });
      return bool
  }


  return (
    <>
      <Nav />
      <div className="cosas">
        <div className="mapContainer">
          <div className="map">
            <img className="mapEsqueleto" src={mapEsqueleto} alt="" />
            <svg
              className="room-availableRoom room-availableRoomAzul" style={findInArray( events, 'Room05')?{fill: "#ff6666"}:{fill: "#71ff71"}}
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
              className="room-availableRoom room-availableRoomRosaArriba" style={findInArray( events, 'Room02')?{fill: "#ff6666"}:{fill: "#71ff71"}}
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
              className="room-availableRoom room-availableRoomRosaDerecha" style={findInArray( events, 'Room03')?{fill: "#ff6666"}:{fill: "#71ff71"}}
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
              className="room-availableRoom room-availableRoomRosaGrande" style={findInArray( events, 'Room04')?{fill: "#ff6666"}:{fill: "#71ff71"}}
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
              className="room-availableRoom room-availableRoomRosaIzquierda" style={findInArray( events, 'Room01')?{fill: "#ff6666"}:{fill: "#71ff71"}}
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
              className="room-availableRoom room-availableRoomVerde" style={findInArray( events, 'Room06')?{fill: "#ff6666"}:{fill: "#71ff71"}}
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
          <div className="leyendaAvaliable">
            <div className="leyenda-item">
              <div className="paleta verdeFuerte"></div>
              <p>Available rooms</p>
            </div>
            <div className="leyenda-item">
              <div className="paleta rojo"></div>
              <p>Not available rooms</p>
            </div>
          </div>
        </div>
      <Footer />
    </>
  );
}

export default AvailableRoom;
