import { useState } from "react";
import { ATTORNEYS } from "../data/constants";
import { FadeIn } from "../components/ui/FadeIn";
import { AttorneyModal } from "../components/ui/AttorneyModal";

export const AttorneysPage = () => {
  const [selected, setSelected] = useState(null);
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
              THE TEAM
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
              Our <span style={{ color: "#C9A84C" }}>Attorneys</span>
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
              Each attorney at Mercer & Holloway is selected for their mastery,
              their character, and their unwavering commitment to client
              outcomes.
            </p>
          </FadeIn>
        </div>
      </section>
      <section style={{ background: "#0D1119", padding: "80px 2rem" }}>
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1px",
            background: "rgba(201,168,76,0.08)",
          }}
        >
          {ATTORNEYS.map((a, i) => (
            <FadeIn key={a.name} delay={i * 0.08}>
              <div
                onClick={() => setSelected(a)}
                style={{
                  background: "#0D1119",
                  padding: "2.5rem",
                  cursor: "pointer",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#131927")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#0D1119")
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setSelected(a)}
                aria-label={`View ${a.name} profile`}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      background: `${a.color}22`,
                      border: `2px solid ${a.color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 22,
                      color: a.color,
                      fontWeight: 700,
                    }}
                  >
                    {a.initials}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: 20,
                        color: "#F0EDE6",
                        fontWeight: 700,
                      }}
                    >
                      {a.name}
                    </div>
                    <div
                      style={{
                        fontFamily: "DM Sans, sans-serif",
                        fontSize: 10,
                        color: "#C9A84C",
                        letterSpacing: 2,
                        textTransform: "uppercase",
                        marginTop: 3,
                      }}
                    >
                      {a.title}
                    </div>
                  </div>
                </div>
                <p
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: 13,
                    color: "#6B7087",
                    lineHeight: 1.8,
                    margin: "0 0 1.5rem",
                  }}
                >
                  {a.bio.slice(0, 100)}...
                </p>
                <div
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: 11,
                    color: "#C9A84C",
                    letterSpacing: 2,
                  }}
                >
                  VIEW PROFILE →
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
      {selected && (
        <AttorneyModal attorney={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};
