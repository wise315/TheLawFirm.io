import { useState, useEffect } from "react";
import { useRouter } from "../context/RouterContext";
import { SITE, TESTIMONIALS, STATS, PRACTICE_AREAS } from "../data/constants";
import { FadeIn } from "../components/ui/FadeIn";
import { Button } from "../components/ui/Button";
import { GoldDivider } from "../components/ui/GoldDivider";

export const HomePage = () => {
  const { navigate } = useRouter();
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const t = TESTIMONIALS[testimonialIdx];

  useEffect(() => {
    const id = setInterval(
      () => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length),
      6000,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(135deg, #0B0F1A 0%, #0F1520 50%, #0B0F1A 100%)",
          position: "relative",
          overflow: "hidden",
          padding: "120px 2rem 80px",
        }}
      >
        {/* Background texture lines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage:
              "repeating-linear-gradient(0deg, #C9A84C 0px, #C9A84C 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, #C9A84C 0px, #C9A84C 1px, transparent 1px, transparent 60px)",
            pointerEvents: "none",
          }}
        />
        {/* Gold orb */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "5%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            width: "100%",
            position: "relative",
          }}
        >
          <div style={{ maxWidth: 780 }}>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 6,
                color: "#C9A84C",
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 700,
                marginBottom: 24,
                opacity: 0,
                animation: "fadeUp 0.8s ease 0.2s forwards",
              }}
            >
              NEW YORK · ESTABLISHED {SITE.founded}
            </div>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(48px, 7vw, 92px)",
                fontWeight: 700,
                lineHeight: 1.05,
                color: "#F0EDE6",
                margin: "0 0 24px",
                opacity: 0,
                animation: "fadeUp 0.8s ease 0.4s forwards",
              }}
            >
              Where Law Meets
              <br />
              <span style={{ color: "#C9A84C" }}>Unyielding</span>
              <br />
              Advocacy.
            </h1>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 17,
                color: "#8A8FA8",
                lineHeight: 1.8,
                maxWidth: 520,
                marginBottom: 40,
                opacity: 0,
                animation: "fadeUp 0.8s ease 0.6s forwards",
              }}
            >
              For over three decades, Mercer & Holloway has stood at the
              forefront of complex legal matters — delivering results that
              protect, empower, and endure.
            </p>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
                opacity: 0,
                animation: "fadeUp 0.8s ease 0.8s forwards",
              }}
            >
              <Button
                variant="primary"
                onClick={() => {
                  navigate("contact");
                  window.scrollTo(0, 0);
                }}
              >
                Request Consultation
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  navigate("practice");
                  window.scrollTo(0, 0);
                }}
              >
                Our Practice Areas
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "2px",
              marginTop: 80,
              maxWidth: 680,
              opacity: 0,
              animation: "fadeUp 0.8s ease 1s forwards",
            }}
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                style={{
                  background: "rgba(201,168,76,0.05)",
                  border: "1px solid rgba(201,168,76,0.12)",
                  padding: "1.5rem 1rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 36,
                    color: "#C9A84C",
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: 10,
                    color: "#8A8FA8",
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    marginTop: 6,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRACTICE AREAS */}
      <section style={{ background: "#0D1119", padding: "100px 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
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
                LEGAL EXPERTISE
              </div>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(32px, 4vw, 52px)",
                  color: "#F0EDE6",
                  fontWeight: 700,
                  margin: 0,
                }}
              >
                Areas of Practice
              </h2>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: 16,
                }}
              >
                <GoldDivider />
              </div>
            </div>
          </FadeIn>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1px",
              background: "rgba(201,168,76,0.08)",
            }}
          >
            {PRACTICE_AREAS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.08}>
                <div
                  style={{
                    background: "#0D1119",
                    padding: "2.5rem",
                    cursor: "pointer",
                    transition: "background 0.3s",
                    borderBottom: "2px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#131927";
                    e.currentTarget.style.borderBottomColor = "#C9A84C";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#0D1119";
                    e.currentTarget.style.borderBottomColor = "transparent";
                  }}
                  onClick={() => {
                    navigate("practice");
                    window.scrollTo(0, 0);
                  }}
                >
                  <div style={{ fontSize: 28, marginBottom: 16 }}>{p.icon}</div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 22,
                      color: "#F0EDE6",
                      fontWeight: 700,
                      margin: "0 0 12px",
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
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section
        style={{
          background: "#0B0F1A",
          padding: "100px 2rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%,-50%)",
            fontSize: 400,
            color: "rgba(201,168,76,0.03)",
            fontFamily: "Georgia, serif",
            lineHeight: 1,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          "
        </div>
        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
          }}
        >
          <FadeIn>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 6,
                color: "#C9A84C",
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 700,
                marginBottom: 40,
              }}
            >
              CLIENT TESTIMONIALS
            </div>
            <div key={testimonialIdx} style={{ animation: "fadeUp 0.5s ease" }}>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(20px, 2.5vw, 28px)",
                  color: "#D0CCBF",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                  margin: "0 0 32px",
                }}
              >
                "{t.quote}"
              </p>
              <div
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: 12,
                  letterSpacing: 3,
                  color: "#C9A84C",
                  textTransform: "uppercase",
                }}
              >
                {t.author}
              </div>
              <div
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: 11,
                  color: "#8A8FA8",
                  marginTop: 4,
                }}
              >
                {t.role}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 8,
                marginTop: 40,
              }}
            >
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIdx(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  style={{
                    width: i === testimonialIdx ? 28 : 8,
                    height: 8,
                    background: i === testimonialIdx ? "#C9A84C" : "#3A3F52",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          background: "linear-gradient(135deg, #0F1520, #131927)",
          padding: "80px 2rem",
          borderTop: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <FadeIn>
          <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(28px, 3.5vw, 44px)",
                color: "#F0EDE6",
                fontWeight: 700,
                margin: "0 0 16px",
              }}
            >
              Your Case Deserves
              <br />
              <span style={{ color: "#C9A84C" }}>Expert Counsel</span>
            </h2>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 14,
                color: "#8A8FA8",
                lineHeight: 1.8,
                marginBottom: 36,
              }}
            >
              Schedule a confidential consultation with one of our senior
              attorneys today.
            </p>
            <Button
              variant="primary"
              onClick={() => {
                navigate("contact");
                window.scrollTo(0, 0);
              }}
            >
              Schedule Consultation
            </Button>
          </div>
        </FadeIn>
      </section>
    </div>
  );
};
