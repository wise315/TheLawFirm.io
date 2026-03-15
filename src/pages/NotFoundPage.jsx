import { useRouter } from "../context/RouterContext";
import { Button } from "../components/ui/Button";

export const NotFoundPage = () => {
  const { navigate } = useRouter();
  return (
    <div
      style={{
        paddingTop: 72,
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0B0F1A",
      }}
    >
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <div
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 140,
            color: "rgba(201,168,76,0.1)",
            lineHeight: 1,
            fontWeight: 700,
          }}
        >
          404
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 40,
            color: "#F0EDE6",
            margin: "-40px 0 16px",
          }}
        >
          Page Not Found
        </h1>
        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: 14,
            color: "#8A8FA8",
            marginBottom: 32,
          }}
        >
          The page you're looking for has been moved or doesn't exist.
        </p>
        <Button
          variant="primary"
          onClick={() => {
            navigate("home");
            window.scrollTo(0, 0);
          }}
        >
          Return Home
        </Button>
      </div>
    </div>
  );
};
