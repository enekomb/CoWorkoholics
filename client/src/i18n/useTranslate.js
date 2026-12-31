import { useEffect, useReducer } from "react";
import { onLanguageChange, translate } from "./language";

/** Returns `translate` and draws the component again when the language changes. */
export default function useTranslate() {
  const [, redraw] = useReducer((count) => count + 1, 0);
  useEffect(() => onLanguageChange(redraw), []);
  return translate;
}
