import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { BASE_PATH } from "./basePath";
import Layout from "./components/Layout";
import { ToastProvider } from "./components/Toast";
import { TEXTS } from "./i18n/texts";
import useTranslate from "./i18n/useTranslate";
import CalendarPage from "./pages/CalendarPage";
import HomePage from "./pages/HomePage";
import MapPage from "./pages/MapPage";
import NotFoundPage from "./pages/NotFoundPage";
import { SessionProvider, useSession } from "./session";

/** Pages for people who have signed in. Everyone else goes to the home page. */
function PrivatePage({ children }) {
  const translate = useTranslate();
  const { user, isLoading } = useSession();
  if (isLoading) {
    return (
      <p className="notice" role="status">
        {translate(TEXTS.app.loading)}
      </p>
    );
  }
  return user ? children : <Navigate to="/" replace />;
}

export default function App() {
  const translate = useTranslate();
  useEffect(() => {
    document.title = translate(TEXTS.app.title);
  });

  return (
    <SessionProvider>
      <ToastProvider>
        <BrowserRouter basename={BASE_PATH}>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/map"
                element={
                  <PrivatePage>
                    <MapPage />
                  </PrivatePage>
                }
              />
              <Route
                path="/calendar"
                element={
                  <PrivatePage>
                    <CalendarPage />
                  </PrivatePage>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </ToastProvider>
    </SessionProvider>
  );
}
