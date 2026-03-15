import { useRouter } from "../context/RouterContext";
import { PRACTICE_AREAS } from "../data/constants";
import { FadeIn } from "../components/ui/FadeIn";
import { Button } from "../components/ui/Button";

export const PracticePage = () => {
  const { navigate } = useRouter();
  return (
    <div style={{ paddingTop: 72 }}>
      <section
        style={{
          background: "linear-gradient(135deg, #0B0F1A, #131927)",
          padding: "100px 2rem 80px",
          borderBottom: "1px solid rgba(201,168,76,0.1)",
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 6,
                color: "#C9A84C",
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 700,
                marginBottom: 16,
              }}
            >
              EXPERTISE
            </div>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(40px, 5vw, 68px)",
                color: "#F0EDE6",
                fontWeight: 700,
                margin: "0 0 24px",
              }}
            >
              Our Practice
              <br />
              <span style={{ color: "#C9A84C" }}>Areas</span>
            </h1>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 15,
                color: "#8A8FA8",
                lineHeight: 1.9,
                maxWidth: 600,
                margin: "0 auto",
              }}
            >
              Six specialized practice groups. One unified commitment to
              exceptional legal representation.
            </p>
          </FadeIn>
        </div>
      </section>
      <section style={{ background: "#0D1119", padding: "80px 2rem" }}>
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "2px",
          }}
        >
          {PRACTICE_AREAS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.06}>
              <div
                style={{
                  background: "#0D1119",
                  border: "1px solid rgba(201,168,76,0.08)",
                  padding: "2.5rem 3rem",
                  display: "grid",
                  gridTemplateColumns: "60px 1fr 1fr auto",
                  gap: "2rem",
                  alignItems: "center",
                  transition: "background 0.3s",
                  cursor: "default",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#131927")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#0D1119")
                }
              >
                <div style={{ fontSize: 36 }}>{p.icon}</div>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 26,
                      color: "#F0EDE6",
                      fontWeight: 700,
                      margin: "0 0 8px",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontSize: 13,
                      color: "#6B7087",
                      lineHeight: 1.8,
                      margin: 0,
                    }}
                  >
                    {p.desc}
                  </p>
                </div>
                <p
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: 13,
                    color: "#8A8FA8",
                    lineHeight: 1.8,
                    margin: 0,
                    borderLeft: "1px solid rgba(201,168,76,0.15)",
                    paddingLeft: "2rem",
                  }}
                >
                  {p.detail}
                </p>
                <Button
                  variant="ghost"
                  onClick={() => {
                    navigate("contact");
                    window.scrollTo(0, 0);
                  }}
                >
                  Inquire →
                </Button>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
};
