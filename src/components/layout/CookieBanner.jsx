import { useState } from "react";
import { Button } from "../ui/Button";

export const CookieBanner = () => {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        background: "#0F1420",
        borderTop: "1px solid rgba(201,168,76,0.2)",
        padding: "1rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1rem",
        flexWrap: "wrap",
      }}
    >
      <p
        style={{
          color: "#8A8FA8",
          fontSize: 12,
          fontFamily: "DM Sans, sans-serif",
          margin: 0,
        }}
      >
        We use essential cookies to ensure our website functions properly.{" "}
        <span style={{ color: "#C9A84C" }}>
          No personal data is sold or shared.
        </span>
      </p>
      <div style={{ display: "flex", gap: "1rem" }}>
        <Button variant="outline" onClick={() => setDismissed(true)}>
          Decline
        </Button>
        <Button variant="primary" onClick={() => setDismissed(true)}>
          Accept
        </Button>
      </div>
    </div>
  );
};
