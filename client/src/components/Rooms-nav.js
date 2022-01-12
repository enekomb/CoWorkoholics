import { Link } from "react-router-dom";
import { GoogleLogout } from "react-google-login";
import "../stylesheets/nav.css";

function Nav() {
  const responseGoogle = (response) => {
    console.log(response);
    window.location.href = "http://localhost:3000/";
  };
  return (
    <nav id="all_nav" class="navbar navbar-expand-sm">
       <div className="logo">
            <Link to="/"><h1 id="title">worköholics_rooms</h1></Link>
       </div>
      <div className="navBar" style={{ display: "flex", flexDirection: "row" }}>
        <button
          class="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#opciones"
        >
          <span class="navbar-toggler-icon" >
          
          </span>
        </button>
        <div class="collapse navbar-collapse" id="opciones">
          <ul class="navbar-nav">
              <Link class="nav-item" to="/map">map</Link>
              <Link class="nav-item" to="/calendar">calendar</Link>
              <Link class="nav-item" to="/available">available</Link>
              <GoogleLogout
                id="logout"
                clientId="2851563669-kk59qgtng6bspik28imaqla2aj0r7b6c.apps.googleusercontent.com"
                buttonText="log out"
                onLogoutSuccess={responseGoogle}
              />
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
