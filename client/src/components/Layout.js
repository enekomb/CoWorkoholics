import { useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { describeError } from "../errorTexts";
import LanguageSwitch from "../i18n/LanguageSwitch";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { useSession } from "../session";
import Heart from "./Heart";
import { useToast } from "./Toast";

function Navigation() {
  const translate = useTranslate();
  const navigate = useNavigate();
  const showToast = useToast();
  const { user, signOut } = useSession();

  async function leave() {
    try {
      await signOut();
      navigate("/");
    } catch (error) {
      showToast(describeError(error, translate), "error");
    }
  }

  return (
    <nav className="navigation" aria-label={translate(TEXTS.layout.mainNavigation)}>
      <NavLink to="/map">{translate(TEXTS.layout.map)}</NavLink>
      <NavLink to="/calendar">{translate(TEXTS.layout.calendar)}</NavLink>
      <span className="user-name" title={user.email}>
        {user.name}
      </span>
      <button type="button" className="button secondary small" onClick={leave}>
        {translate(TEXTS.layout.signOut)}
      </button>
    </nav>
  );
}

export default function Layout({ children }) {
  const translate = useTranslate();
  const { user } = useSession();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        {translate(TEXTS.layout.skipToContent)}
      </a>
      <header className="top-bar">
        <Link to="/" className="logo">
          <Heart size={22} /> worköholics_rooms
        </Link>
        {user && <Navigation />}
        <LanguageSwitch />
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div>
          <p className="logo">worköholics_rooms</p>
          <p>{translate(TEXTS.layout.slogan)}</p>
        </div>
        <p className="made-by">
          {translate(TEXTS.layout.madeBy)} <Heart size={14} />
        </p>
      </footer>
    </>
  );
}
