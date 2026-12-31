import { TEXTS, getMeetingTitle } from "./i18n/texts";

export function describeErrorCode(code, details, translate) {
  const text = TEXTS.errors[code] ?? TEXTS.errors.unexpected;
  return translate(text, { title: getMeetingTitle(details?.title, translate) });
}

export function describeError(error, translate) {
  return describeErrorCode(error.code, error.details, translate);
}

/**
 * Texts for each field of a form. An error that belongs to no field goes to `form`.
 * They are worked out on each drawing, so they follow the language.
 */
export function describeFormErrors(error, translate) {
  if (!error) return {};
  const fields = Object.entries(error.fields ?? {});
  if (fields.length === 0) return { form: describeError(error, translate) };
  return Object.fromEntries(
    fields.map(([field, code]) => [field, describeErrorCode(code, error.details, translate)]),
  );
}
