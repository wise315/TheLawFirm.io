import { useRouter } from "../../context/RouterContext";
import { SITE, PRACTICE_AREAS } from "../../data/constants";

export const Footer = () => {
  const { navigate } = useRouter();
  return (
    <footer
      style={{
        background: "#07090F",
        borderTop: "1px solid rgba(201,168,76,0.15)",
        padding: "4rem 2rem 2rem",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 20,
                fontWeight: 700,
                color: "#F0EDE6",
                letterSpacing: 2,
                marginBottom: 8,
              }}
            >
              MERCER <span style={{ color: "#C9A84C" }}>&</span> HOLLOWAY
            </div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 4,
                color: "#8A8FA8",
                marginBottom: 16,
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              ATTORNEYS AT LAW · EST. 1987
            </div>
            <p
              style={{
                color: "#6B7087",
                fontSize: 13,
                lineHeight: 1.8,
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              Delivering excellence in law for over three decades. Trusted by
              individuals and institutions alike.
            </p>
          </div>
          <div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 4,
                color: "#C9A84C",
                fontWeight: 700,
                marginBottom: 20,
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              PRACTICE AREAS
            </div>
            {PRACTICE_AREAS.map((p) => (
              <button
                key={p.title}
                onClick={() => {
                  navigate("practice");
                  window.scrollTo(0, 0);
                }}
                style={{
                  display: "block",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#6B7087",
                  fontSize: 13,
                  marginBottom: 10,
                  textAlign: "left",
                  fontFamily: "DM Sans, sans-serif",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#C9A84C")}
                onMouseLeave={(e) => (e.target.style.color = "#6B7087")}
              >
                {p.title}
              </button>
            ))}
          </div>
          <div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 4,
                color: "#C9A84C",
                fontWeight: 700,
                marginBottom: 20,
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              CONTACT
            </div>
            <div
              style={{
                color: "#6B7087",
                fontSize: 13,
                lineHeight: 2.2,
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              <div>{SITE.address}</div>
              <a
                href={`tel:${SITE.phone}`}
                style={{ color: "#6B7087", textDecoration: "none" }}
              >
                {SITE.phone}
              </a>
              <br />
              <a
                href={`mailto:${SITE.email}`}
                style={{ color: "#C9A84C", textDecoration: "none" }}
              >
                {SITE.email}
              </a>
            </div>
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(201,168,76,0.1)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div
            style={{
              color: "#3A3F52",
              fontSize: 11,
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            © {new Date().getFullYear()} Mercer & Holloway LLP. All rights
            reserved.
          </div>
          <div
            style={{
              color: "#3A3F52",
              fontSize: 11,
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            Attorney Advertising. Prior results do not guarantee similar
            outcomes.
          </div>
        </div>
      </div>
    </footer>
  );
};
