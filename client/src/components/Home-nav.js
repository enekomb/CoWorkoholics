import "../stylesheets/nav.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function Nav() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    const user = { name, email };
    localStorage.setItem("user", JSON.stringify(user));
    window.location.href = "http://localhost:3000/map";
  };

  return (
    <div id="navBar_home">
      <div id="logo_home">
        <Link to="/">
          <h1 id="title">worköholics_rooms</h1>
        </Link>
      </div>
      <nav id="login">
        <form onSubmit={handleLogin} style={{ display: "flex", gap: "0.5rem" }}>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Sign in</button>
        </form>
      </nav>
    </div>
  );
}

  export default Nav;