import { useState } from "react";
import { useRouter } from "../../context/RouterContext";
import { useScrollY } from "../../hooks";
import { SITE, NAV_LINKS } from "../../data/constants";
import { Button } from "../ui/Button";

export const Navbar = () => {
  const { page, navigate } = useRouter();
  const scrollY = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = scrollY > 60;

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(11,15,26,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
        transition: "all 0.4s ease",
        padding: "0 2rem",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <button
          onClick={() => {
            navigate("home");
            setMenuOpen(false);
            window.scrollTo(0, 0);
          }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            textAlign: "left",
          }}
          aria-label="Go to homepage"
        >
          <div
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#F0EDE6",
              letterSpacing: 2,
            }}
          >
            MERCER <span style={{ color: "#C9A84C" }}>&</span> HOLLOWAY
          </div>
          <div
            style={{
              fontSize: 9,
              letterSpacing: 4,
              color: "#8A8FA8",
              marginTop: 2,
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            ATTORNEYS AT LAW · EST. {SITE.founded}
          </div>
        </button>

        {/* Desktop nav */}
        <div
          style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.page}
              onClick={() => {
                navigate(l.page);
                window.scrollTo(0, 0);
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
                fontSize: 11,
                letterSpacing: 3,
                textTransform: "uppercase",
                fontWeight: 600,
                color: page === l.page ? "#C9A84C" : "#8A8FA8",
                borderBottom:
                  page === l.page
                    ? "1px solid #C9A84C"
                    : "1px solid transparent",
                paddingBottom: 2,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (page !== l.page) e.target.style.color = "#F0EDE6";
              }}
              onMouseLeave={(e) => {
                if (page !== l.page) e.target.style.color = "#8A8FA8";
              }}
            >
              {l.label}
            </button>
          ))}
          <Button
            variant="outline"
            onClick={() => {
              navigate("contact");
              window.scrollTo(0, 0);
            }}
          >
            Free Consultation
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="show-mobile"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#C9A84C",
            fontSize: 24,
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(11,15,26,0.99)",
            borderTop: "1px solid rgba(201,168,76,0.2)",
            padding: "1.5rem 2rem 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
          }}
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.page}
              onClick={() => {
                navigate(l.page);
                setMenuOpen(false);
                window.scrollTo(0, 0);
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                fontFamily: "DM Sans, sans-serif",
                fontSize: 13,
                letterSpacing: 3,
                textTransform: "uppercase",
                fontWeight: 600,
                color: page === l.page ? "#C9A84C" : "#F0EDE6",
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
