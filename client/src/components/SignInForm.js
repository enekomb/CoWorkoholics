import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { describeFormErrors } from "../errorTexts";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { useSession } from "../session";
import Field from "./Field";

export default function SignInForm() {
  const translate = useTranslate();
  const navigate = useNavigate();
  const { signIn } = useSession();
  const [person, setPerson] = useState({ name: "", email: "" });
  const [error, setError] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const messages = describeFormErrors(error, translate);

  function changeField(event) {
    setPerson({ ...person, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    if (isSending) return;
    setIsSending(true);
    setError(null);
    try {
      await signIn(person);
      navigate("/map");
    } catch (failure) {
      setError(failure);
      setIsSending(false);
    }
  }

  return (
    <form className="card sign-in" onSubmit={submit} noValidate>
      <h2>{translate(TEXTS.signIn.title)}</h2>
      <Field
        id="name"
        name="name"
        label={translate(TEXTS.signIn.name)}
        autoComplete="name"
        value={person.name}
        maxLength={60}
        onChange={changeField}
        error={messages.name}
      />
      <Field
        id="email"
        name="email"
        label={translate(TEXTS.signIn.email)}
        type="email"
        autoComplete="email"
        value={person.email}
        onChange={changeField}
        error={messages.email}
        hint={translate(TEXTS.signIn.emailHint)}
      />
      {messages.form && (
        <p className="error" role="alert">
          {messages.form}
        </p>
      )}
      <button type="submit" className="button block" disabled={isSending}>
        {translate(isSending ? TEXTS.signIn.submitting : TEXTS.signIn.submit)}
      </button>
      <p className="muted small">{translate(TEXTS.signIn.demoNotice)}</p>
    </form>
  );
}
