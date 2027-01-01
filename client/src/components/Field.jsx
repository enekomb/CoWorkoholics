/** Label, control and message, linked together for screen readers. */
export default function Field({ id, label, hint, error, as: Control = "input", ...controlProps }) {
  const note = error || hint;
  const noteId = `${id}-note`;
  return (
    <div className={error ? "field invalid" : "field"}>
      <label htmlFor={id}>{label}</label>
      <Control
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={note ? noteId : undefined}
        {...controlProps}
      />
      {note && (
        <p id={noteId} className={error ? "error" : "hint"} role={error ? "alert" : undefined}>
          {note}
        </p>
      )}
    </div>
  );
}
