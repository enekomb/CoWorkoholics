import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import SignInForm from "../components/SignInForm";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import officeLife from "../images/office-life.svg";
import workCorner from "../images/work-corner.webp";
import { useSession } from "../session";

const HOW_IT_WORKS = [
  { icon: "pin", title: TEXTS.home.pickTitle, text: TEXTS.home.pickText },
  { icon: "calendar", title: TEXTS.home.bookTitle, text: TEXTS.home.bookText },
  { icon: "people", title: TEXTS.home.meetTitle, text: TEXTS.home.meetText },
];

function Welcome({ name }) {
  const translate = useTranslate();
  return (
    <div className="card sign-in">
      <h2>{translate(TEXTS.home.greeting, { name })}</h2>
      <Link className="button block" to="/map">
        {translate(TEXTS.calendar.bookRoom)}
      </Link>
      <Link className="button secondary block" to="/calendar">
        {translate(TEXTS.home.seeCalendar)}
      </Link>
    </div>
  );
}

export default function HomePage() {
  const translate = useTranslate();
  const { user, isLoading } = useSession();
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>{translate(TEXTS.home.title)}</h1>
          <p>{translate(TEXTS.home.introduction)}</p>
          <img src={officeLife} alt="" className="hero-picture" width="942" height="725" />
        </div>
        <div>{!isLoading && (user ? <Welcome name={user.name} /> : <SignInForm />)}</div>
      </section>

      <section className="how-it-works">
        <h2>{translate(TEXTS.home.howItWorks)}</h2>
        <ol>
          {HOW_IT_WORKS.map(({ icon, title, text }) => (
            <li key={title.en} className="card">
              <Icon name={icon} size={44} />
              <h3>{translate(title)}</h3>
              <p>{translate(text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <figure className="office">
        <img
          src={workCorner}
          alt={translate(TEXTS.home.officePhoto)}
          loading="lazy"
          width="1400"
          height="700"
        />
        <figcaption>{translate(TEXTS.home.office)}</figcaption>
      </figure>
    </>
  );
}
