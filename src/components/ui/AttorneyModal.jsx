import { useEffect } from "react";
import { GoldDivider } from "./GoldDivider";

export const AttorneyModal = ({ attorney, onClose }) => {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${attorney.name} profile`}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        background: "rgba(7,9,15,0.92)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        backdropFilter: "blur(8px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#131927",
          border: "1px solid rgba(201,168,76,0.25)",
          maxWidth: 560,
          width: "100%",
          padding: "3rem",
          position: "relative",
          animation: "fadeUp 0.3s ease",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: 16,
            right: 20,
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#8A8FA8",
            fontSize: 20,
          }}
        >
          ✕
        </button>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: `${attorney.color}22`,
              border: `2px solid ${attorney.color}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 26,
              color: attorney.color,
              fontWeight: 700,
            }}
          >
            {attorney.initials}
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 24,
                color: "#F0EDE6",
                fontWeight: 700,
              }}
            >
              {attorney.name}
            </div>
            <div
              style={{
                color: "#C9A84C",
                fontSize: 11,
                letterSpacing: 3,
                fontFamily: "DM Sans, sans-serif",
                textTransform: "uppercase",
                marginTop: 4,
              }}
            >
              {attorney.title}
            </div>
          </div>
        </div>
        <GoldDivider />
        <p
          style={{
            color: "#A0A5B8",
            fontSize: 14,
            lineHeight: 1.9,
            fontFamily: "DM Sans, sans-serif",
            margin: "1.5rem 0",
          }}
        >
          {attorney.bio}
        </p>
        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          <div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 3,
                color: "#C9A84C",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              EXPERIENCE
            </div>
            <div
              style={{
                color: "#F0EDE6",
                fontSize: 14,
                marginTop: 4,
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {attorney.cases}
            </div>
          </div>
          <div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 3,
                color: "#C9A84C",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              BAR ADMISSIONS
            </div>
            <div
              style={{
                color: "#F0EDE6",
                fontSize: 14,
                marginTop: 4,
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {attorney.bar}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
