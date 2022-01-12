import "../stylesheets/nav.css"
import { GoogleLogin } from 'react-google-login';
import {Link} from 'react-router-dom'

function Nav() {

    const  responseGoogle = (response)=>{

        console.log(response.profileObj)
        if  (response.profileObj !== undefined){
            localStorage.setItem('user', JSON.stringify(response.profileObj))
            window.location.href = "http://localhost:3000/map"}
    }
    return (
    <div id="navBar_home" >
        <div id="logo_home">
            <Link to="/"><h1 id="title">worköholics_rooms</h1></Link>
        </div>
        <nav id="login">
                <GoogleLogin
                    clientId= "2851563669-kk59qgtng6bspik28imaqla2aj0r7b6c.apps.googleusercontent.com"
                    buttonText="Sign In" 
                    onSuccess={responseGoogle} 
                    onFailure={responseGoogle}
                    isSignedIn={true}/>
        </nav>
    </div>
    );
  }

  export default Nav;