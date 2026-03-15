import { useScrollY } from "../../hooks";

export const BackToTop = () => {
  const scrollY = useScrollY();
  if (scrollY < 400) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        zIndex: 99,
        width: 44,
        height: 44,
        background: "#C9A84C",
        color: "#0B0F1A",
        border: "none",
        cursor: "pointer",
        fontSize: 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 24px rgba(201,168,76,0.4)",
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      ↑
    </button>
  );
};
