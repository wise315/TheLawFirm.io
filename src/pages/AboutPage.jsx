import { FadeIn } from "../components/ui/FadeIn";
import { GoldDivider } from "../components/ui/GoldDivider";

export const AboutPage = () => {
  const VALUES = [
    {
      title: "Integrity",
      desc: "We hold ourselves to the highest ethical standards, placing client trust above all else.",
    },
    {
      title: "Excellence",
      desc: "Mediocrity has no place in our practice. We pursue mastery in every matter we undertake.",
    },
    {
      title: "Discretion",
      desc: "Your confidences are sacred. We safeguard them with absolute professionalism.",
    },
    {
      title: "Legacy",
      desc: "We build lasting relationships and deliver outcomes that stand the test of time.",
    },
  ];
  const AWARDS = [
    "Chambers USA — Top-Ranked Firm, 2018–2024",
    "The American Lawyer — A-List Firm, 2021",
    "Best Lawyers in America — 12 Attorneys Listed, 2024",
    "NY State Bar — Distinguished Service Award, 2022",
    "Legal 500 USA — Tier 1 Litigation, 2023",
  ];

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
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
              OUR FIRM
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
              A Legacy of
              <br />
              <span style={{ color: "#C9A84C" }}>Legal Excellence</span>
            </h1>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 16,
                color: "#8A8FA8",
                lineHeight: 1.9,
                maxWidth: 680,
                margin: "0 auto",
              }}
            >
              Founded in 1987 by Victoria Mercer and James Holloway, our firm
              was built on a singular conviction: that every client deserves the
              same rigorous advocacy, meticulous preparation, and strategic
              vision that defines the world's finest legal practices.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section style={{ background: "#0D1119", padding: "80px 2rem" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          <FadeIn>
            <div>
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
                OUR STORY
              </div>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 40,
                  color: "#F0EDE6",
                  fontWeight: 700,
                  margin: "0 0 24px",
                }}
              >
                Thirty-Seven Years of Trust
              </h2>
              <GoldDivider />
              <div style={{ marginTop: 24 }}>
                {[
                  "What began as a two-attorney practice on Madison Avenue has grown into one of New York's most respected full-service firms, with over 40 attorneys across six practice groups.",
                  "Our growth has been intentional — never sacrificing depth for breadth, never compromising on the quality of counsel we provide to each client regardless of matter size.",
                  "Today, we represent Fortune 100 corporations, sovereign governments, high-net-worth individuals, and entrepreneurs who trust us with their most consequential legal needs.",
                ].map((text, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontSize: 14,
                      color: "#8A8FA8",
                      lineHeight: 1.9,
                      marginBottom: 16,
                    }}
                  >
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div
              style={{
                background: "#131927",
                border: "1px solid rgba(201,168,76,0.2)",
                padding: "3rem",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 6,
                  color: "#C9A84C",
                  fontFamily: "DM Sans, sans-serif",
                  fontWeight: 700,
                  marginBottom: 24,
                }}
              >
                RECOGNITION & AWARDS
              </div>
              {AWARDS.map((a, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      background: "#C9A84C",
                      transform: "rotate(45deg)",
                      marginTop: 5,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontSize: 13,
                      color: "#A0A5B8",
                      lineHeight: 1.6,
                    }}
                  >
                    {a}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "#0B0F1A", padding: "80px 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 6,
                  color: "#C9A84C",
                  fontFamily: "DM Sans, sans-serif",
                  fontWeight: 700,
                  marginBottom: 12,
                }}
              >
                OUR FOUNDATION
              </div>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 44,
                  color: "#F0EDE6",
                  fontWeight: 700,
                  margin: 0,
                }}
              >
                Core Values
              </h2>
            </div>
          </FadeIn>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1px",
              background: "rgba(201,168,76,0.08)",
            }}
          >
            {VALUES.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.1}>
                <div
                  style={{
                    background: "#0B0F1A",
                    padding: "3rem 2rem",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 28,
                      color: "#C9A84C",
                      fontWeight: 700,
                      marginBottom: 16,
                    }}
                  >
                    {v.title}
                  </div>
                  <p
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontSize: 13,
                      color: "#6B7087",
                      lineHeight: 1.8,
                      margin: 0,
                    }}
                  >
                    {v.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
