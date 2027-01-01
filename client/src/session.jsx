import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SESSION_EXPIRED, api } from "./api";

const SessionContext = createContext(null);

export function useSession() {
  return useContext(SessionContext);
}

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .fetchSession()
      .then((session) => setUser(session.user))
      .catch(() => {}) // Without a session, the visitor simply sees the sign-in form.
      .finally(() => setIsLoading(false));

    const forgetUser = () => setUser(null);
    window.addEventListener(SESSION_EXPIRED, forgetUser);
    return () => window.removeEventListener(SESSION_EXPIRED, forgetUser);
  }, []);

  const signIn = useCallback(async (person) => {
    const session = await api.signIn(person);
    setUser(session.user);
  }, []);

  const signOut = useCallback(async () => {
    await api.signOut();
    setUser(null);
  }, []);

  const session = useMemo(() => ({ user, isLoading, signIn, signOut }), [user, isLoading, signIn, signOut]);
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}
