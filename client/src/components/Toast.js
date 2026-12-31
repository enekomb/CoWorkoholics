import { createContext, useCallback, useContext, useEffect, useState } from "react";

const VISIBLE_MILLISECONDS = 4500;
const ToastContext = createContext(() => {});

/** Returns `showToast(text, kind)`, where `kind` is "success" or "error". */
export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const showToast = useCallback((text, kind = "success") => setToast({ text, kind }), []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), VISIBLE_MILLISECONDS);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toast && <p className={`toast ${toast.kind}`}>{toast.text}</p>}
      </div>
    </ToastContext.Provider>
  );
}
