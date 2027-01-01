import { Link } from "react-router-dom";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";

export default function NotFoundPage() {
  const translate = useTranslate();
  return (
    <div className="page not-found">
      <h1>{translate(TEXTS.notFound.title)}</h1>
      <p className="muted">{translate(TEXTS.notFound.explanation)}</p>
      <Link className="button" to="/">
        {translate(TEXTS.notFound.goHome)}
      </Link>
    </div>
  );
}
