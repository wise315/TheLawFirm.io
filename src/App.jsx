import { useState, useCallback } from "react";
import { RouterContext } from "./context/RouterContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { BackToTop } from "./components/layout/BackToTop";
import { CookieBanner } from "./components/layout/CookieBanner";

// Pages
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { PracticePage } from "./pages/PracticePage";
import { AttorneysPage } from "./pages/AttorneysPage";
import { ContactPage } from "./pages/ContactPage";
import { NotFoundPage } from "./pages/NotFoundPage";

const PageRenderer = ({ page }) => {
  switch (page) {
    case "home":
      return <HomePage />;
    case "about":
      return <AboutPage />;
    case "practice":
      return <PracticePage />;
    case "attorneys":
      return <AttorneysPage />;
    case "contact":
      return <ContactPage />;
    default:
      return <NotFoundPage />;
  }
};

export default function App() {
  const [page, setPage] = useState("home");
  const navigate = useCallback((p) => setPage(p), []);

  return (
    <ErrorBoundary>
      <RouterContext.Provider value={{ page, navigate }}>
        {/* Global Styles */}
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600;700&display=swap');

          *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
          html { scroll-behavior: smooth; }
          body { background: #0B0F1A; color: #F0EDE6; -webkit-font-smoothing: antialiased; }

          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(24px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @media (max-width: 768px) {
            .hidden-mobile { display: none !important; }
            .show-mobile { display: block !important; }
          }
          @media (min-width: 769px) {
            .show-mobile { display: none !important; }
          }

          input::placeholder, textarea::placeholder { color: #3A3F52; }
          input, textarea, select { color-scheme: dark; }
          :focus-visible { outline: 2px solid #C9A84C; outline-offset: 2px; }
          ::-webkit-scrollbar { width: 6px; }
          ::-webkit-scrollbar-track { background: #0B0F1A; }
          ::-webkit-scrollbar-thumb { background: #C9A84C44; border-radius: 3px; }
        `}</style>

        <Navbar />
        <main>
          <PageRenderer page={page} />
        </main>
        <Footer />
        <BackToTop />
        <CookieBanner />
      </RouterContext.Provider>
    </ErrorBoundary>
  );
}
