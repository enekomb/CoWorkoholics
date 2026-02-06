import { Link } from "react-router-dom";
import "../stylesheets/nav.css";

function Nav() {
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "http://localhost:3000/";
  };
  return (
    <nav id="all_nav" className="navbar navbar-expand-sm">
       <div className="logo">
            <Link to="/"><h1 id="title">worköholics_rooms</h1></Link>
       </div>
      <div className="navBar" style={{ display: "flex", flexDirection: "row" }}>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#opciones"
        >
          <span className="navbar-toggler-icon" >
          
          </span>
        </button>
        <div className="collapse navbar-collapse" id="opciones">
          <ul className="navbar-nav">
              <Link className="nav-item" to="/map">map</Link>
              <Link className="nav-item" to="/calendar">calendar</Link>
              <Link className="nav-item" to="/available">available</Link>
              <button id="logout" type="button" onClick={handleLogout}>
                log out
              </button>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
