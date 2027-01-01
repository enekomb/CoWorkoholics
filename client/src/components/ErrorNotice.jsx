import { describeError } from "../errorTexts";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";

export default function ErrorNotice({ error, onRetry }) {
  const translate = useTranslate();
  return (
    <p className="notice error" role="alert">
      {describeError(error, translate)}{" "}
      <button type="button" className="button secondary small" onClick={onRetry}>
        {translate(TEXTS.app.tryAgain)}
      </button>
    </p>
  );
}
