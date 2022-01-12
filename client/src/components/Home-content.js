import "../stylesheets/home-content.css"
import icono1 from "../images/icons/reunion.png"
import icono2 from "../images/icons/plano.png"
import icono3 from "../images/icons/calendar.png"

function Content(){
    return (<>
    <div className="cuadros">
        <div style={{display: "flex", flexDirection: "row", justifyContent: "Space-around"}}>
        <div className="icons">
            <div>
                <img src={icono1} alt="" className="contentImage"/>
                <p>Meet</p>
            </div>
        </div>

        <div className="icons">
            <div>
                <img src={icono2} alt=""  className="contentImage"/>
                <p>Room</p>
            </div>
        </div>

        <div className="icons">
            <div>
                <img src={icono3} alt="" className="contentImage"/>
                <p>Book</p>
            </div>
        </div>
        </div>
    </div>   
</>
        
    )
}

export default Content