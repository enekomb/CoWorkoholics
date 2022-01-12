import { Link } from "react-router-dom";
import { GoogleLogout } from "react-google-login";
{/* <script src="js/cesta.js"></script> */}

function Nav() {
  const responseGoogle = (response) => {
    console.log(response);
    window.location.href = "http://localhost:3000/";
  };
  function openNav() {
    document.getElementById("mySidepanel").style.width = "250px";
  }
  
  function closeNav() {
    document.getElementById("mySidepanel").style.width = "0";
  }
  
  let open = false;
  function openClose() {
    if (open == false) {
      openNav();
      open = true;
    } else {
      closeNav();
      open = false;
    }
  }
  return (
    <div className="navBar" style={{ display: "flex", flexDirection: "row" }}>
      <div className="logo">
        <h1 id="title"><b>worköholics_rooms</b></h1>
      </div>

      <div id="mySidepanel" class="sidepanel">
        <a href="javascript:void(0)" class="closebtn" onclick="closeNav()">
          ×
        </a>
        <nav>
          <ul
            style={{ display: "flex", flexDirection: "row", listStyle: "none" }}
          >
            <li style={{ margin: "10px" }}>
              <Link to="/map">map</Link>
            </li>
            <li style={{ margin: "10px" }}>
              <Link to="/cards">rooms</Link>
            </li>
            <li style={{ margin: "10px" }}>
              <Link to="/available">available</Link>
            </li>
            <li style={{ margin: "10px" }}>
              <Link to="/calendar">calendar</Link>
            </li>
            <li style={{ margin: "10px" }}>
              <Link to="/events">events</Link>
            </li>
            <li style={{ marginLeft: "50vw", justifyContent: "flex-end" }}>
              <GoogleLogout
                clientId="2851563669-kk59qgtng6bspik28imaqla2aj0r7b6c.apps.googleusercontent.com"
                buttonText="log out"
                onLogoutSuccess={responseGoogle}
              />
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Nav;
