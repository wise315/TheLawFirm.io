import { useState } from "react";
import { useRateLimit } from "../hooks";
import { sanitize, validators } from "../utils";
import { SITE } from "../data/constants";
import { FadeIn } from "../components/ui/FadeIn";
import { GoldDivider } from "../components/ui/GoldDivider";
import { Button } from "../components/ui/Button";

export const ContactPage = () => {
  const { cooldown, remaining, trigger } = useRateLimit(30000);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    caseType: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const CASE_TYPES = [
    "Corporate Law",
    "Criminal Defense",
    "Litigation",
    "Real Estate",
    "Intellectual Property",
    "Family Law",
    "Other",
  ];

  const validate = () => {
    const e = {};
    if (!validators.name(form.name))
      e.name = "Please enter a valid name (2–80 characters).";
    if (!validators.email(form.email))
      e.email = "Please enter a valid email address.";
    if (!validators.phone(form.phone))
      e.phone = "Please enter a valid phone number.";
    if (!form.caseType) e.caseType = "Please select a case type.";
    if (!validators.message(form.message))
      e.message = "Message must be 10–2000 characters.";
    return e;
  };

  const handleChange = (field) => (e) => {
    const val = sanitize(e.target.value);
    setForm((f) => ({ ...f, [field]: val }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    trigger();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", caseType: "", message: "" });
  };

  const inputStyle = (field) => ({
    width: "100%",
    background: "#0B0F1A",
    border: `1px solid ${errors[field] ? "#E05252" : "rgba(201,168,76,0.2)"}`,
    color: "#F0EDE6",
    padding: "14px 16px",
    fontFamily: "DM Sans, sans-serif",
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  });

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
              GET IN TOUCH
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
              Request a<br />
              <span style={{ color: "#C9A84C" }}>Consultation</span>
            </h1>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 15,
                color: "#8A8FA8",
                lineHeight: 1.9,
                maxWidth: 560,
                margin: "0 auto",
              }}
            >
              Your inquiry is held in strict confidence. A senior attorney will
              respond within one business day.
            </p>
          </FadeIn>
        </div>
      </section>

      <section style={{ background: "#0D1119", padding: "80px 2rem" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4rem",
          }}
        >
          {/* Contact Info */}
          <FadeIn>
            <div>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 34,
                  color: "#F0EDE6",
                  fontWeight: 700,
                  margin: "0 0 8px",
                }}
              >
                Our Office
              </h2>
              <GoldDivider />
              <div style={{ marginTop: 24 }}>
                {[
                  { label: "ADDRESS", value: SITE.address },
                  { label: "TELEPHONE", value: SITE.phone },
                  { label: "EMAIL", value: SITE.email },
                  {
                    label: "HOURS",
                    value:
                      "Mon–Fri: 8:00 AM – 7:00 PM\nSat: 9:00 AM – 1:00 PM (by appointment)",
                  },
                ].map((item) => (
                  <div key={item.label} style={{ marginBottom: 28 }}>
                    <div
                      style={{
                        fontSize: 10,
                        letterSpacing: 4,
                        color: "#C9A84C",
                        fontFamily: "DM Sans, sans-serif",
                        fontWeight: 700,
                        marginBottom: 6,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontFamily: "DM Sans, sans-serif",
                        fontSize: 14,
                        color: "#8A8FA8",
                        lineHeight: 1.8,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  background: "#131927",
                  border: "1px solid rgba(201,168,76,0.15)",
                  padding: "1.5rem",
                  marginTop: 16,
                }}
              >
                <div
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: 11,
                    color: "#C9A84C",
                    letterSpacing: 3,
                    marginBottom: 8,
                  }}
                >
                  CONFIDENTIALITY NOTICE
                </div>
                <p
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: 12,
                    color: "#6B7087",
                    lineHeight: 1.8,
                    margin: 0,
                  }}
                >
                  All communications are protected by attorney-client privilege.
                  Your information will never be shared without your explicit
                  consent.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.2}>
            <div
              style={{
                background: "#131927",
                border: "1px solid rgba(201,168,76,0.15)",
                padding: "2.5rem",
              }}
            >
              {submitted ? (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 28,
                      color: "#C9A84C",
                      margin: "0 0 12px",
                    }}
                  >
                    Message Received
                  </h3>
                  <p
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontSize: 14,
                      color: "#8A8FA8",
                      lineHeight: 1.8,
                    }}
                  >
                    Thank you for reaching out. A member of our team will
                    contact you within one business day.
                  </p>
                </div>
              ) : (
                <div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 28,
                      color: "#F0EDE6",
                      margin: "0 0 24px",
                    }}
                  >
                    Send a Message
                  </h3>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "DM Sans, sans-serif",
                          fontSize: 10,
                          letterSpacing: 3,
                          color: "#C9A84C",
                          marginBottom: 6,
                        }}
                      >
                        FULL NAME *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={handleChange("name")}
                        placeholder="Jane Smith"
                        style={inputStyle("name")}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#C9A84C")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = errors.name
                            ? "#E05252"
                            : "rgba(201,168,76,0.2)")
                        }
                        aria-required="true"
                        aria-label="Full name"
                        maxLength={80}
                      />
                      {errors.name && (
                        <div
                          style={{
                            color: "#E05252",
                            fontSize: 11,
                            marginTop: 4,
                            fontFamily: "DM Sans, sans-serif",
                          }}
                        >
                          {errors.name}
                        </div>
                      )}
                    </div>
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "DM Sans, sans-serif",
                          fontSize: 10,
                          letterSpacing: 3,
                          color: "#C9A84C",
                          marginBottom: 6,
                        }}
                      >
                        EMAIL *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        placeholder="jane@example.com"
                        style={inputStyle("email")}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#C9A84C")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = errors.email
                            ? "#E05252"
                            : "rgba(201,168,76,0.2)")
                        }
                        aria-required="true"
                        aria-label="Email address"
                        maxLength={120}
                      />
                      {errors.email && (
                        <div
                          style={{
                            color: "#E05252",
                            fontSize: 11,
                            marginTop: 4,
                            fontFamily: "DM Sans, sans-serif",
                          }}
                        >
                          {errors.email}
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "DM Sans, sans-serif",
                          fontSize: 10,
                          letterSpacing: 3,
                          color: "#C9A84C",
                          marginBottom: 6,
                        }}
                      >
                        PHONE
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={handleChange("phone")}
                        placeholder="+1 (212) 555-0100"
                        style={inputStyle("phone")}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#C9A84C")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = errors.phone
                            ? "#E05252"
                            : "rgba(201,168,76,0.2)")
                        }
                        aria-label="Phone number"
                        maxLength={20}
                      />
                      {errors.phone && (
                        <div
                          style={{
                            color: "#E05252",
                            fontSize: 11,
                            marginTop: 4,
                            fontFamily: "DM Sans, sans-serif",
                          }}
                        >
                          {errors.phone}
                        </div>
                      )}
                    </div>
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "DM Sans, sans-serif",
                          fontSize: 10,
                          letterSpacing: 3,
                          color: "#C9A84C",
                          marginBottom: 6,
                        }}
                      >
                        CASE TYPE *
                      </label>
                      <select
                        value={form.caseType}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, caseType: e.target.value }));
                          if (errors.caseType)
                            setErrors((er) => ({ ...er, caseType: undefined }));
                        }}
                        style={{
                          ...inputStyle("caseType"),
                          appearance: "none",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#C9A84C")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = errors.caseType
                            ? "#E05252"
                            : "rgba(201,168,76,0.2)")
                        }
                        aria-required="true"
                        aria-label="Case type"
                      >
                        <option value="" style={{ background: "#131927" }}>
                          Select area...
                        </option>
                        {CASE_TYPES.map((c) => (
                          <option
                            key={c}
                            value={c}
                            style={{ background: "#131927" }}
                          >
                            {c}
                          </option>
                        ))}
                      </select>
                      {errors.caseType && (
                        <div
                          style={{
                            color: "#E05252",
                            fontSize: 11,
                            marginTop: 4,
                            fontFamily: "DM Sans, sans-serif",
                          }}
                        >
                          {errors.caseType}
                        </div>
                      )}
                    </div>
                  </div>
                  <div style={{ marginBottom: "1.5rem" }}>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "DM Sans, sans-serif",
                        fontSize: 10,
                        letterSpacing: 3,
                        color: "#C9A84C",
                        marginBottom: 6,
                      }}
                    >
                      MESSAGE *
                    </label>
                    <textarea
                      value={form.message}
                      onChange={handleChange("message")}
                      placeholder="Please briefly describe your legal matter..."
                      rows={5}
                      style={{
                        ...inputStyle("message"),
                        resize: "vertical",
                        minHeight: 120,
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                      onBlur={(e) =>
                        (e.target.style.borderColor = errors.message
                          ? "#E05252"
                          : "rgba(201,168,76,0.2)")
                      }
                      aria-required="true"
                      aria-label="Message"
                      maxLength={2000}
                    />
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      {errors.message && (
                        <div
                          style={{
                            color: "#E05252",
                            fontSize: 11,
                            marginTop: 4,
                            fontFamily: "DM Sans, sans-serif",
                          }}
                        >
                          {errors.message}
                        </div>
                      )}
                      <div
                        style={{
                          color: "#3A3F52",
                          fontSize: 11,
                          marginTop: 4,
                          fontFamily: "DM Sans, sans-serif",
                          marginLeft: "auto",
                        }}
                      >
                        {form.message.length}/2000
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    type="button"
                    onClick={handleSubmit}
                    disabled={cooldown}
                  >
                    {cooldown
                      ? `Please wait ${remaining}s...`
                      : "Submit Inquiry"}
                  </Button>
                  <p
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontSize: 11,
                      color: "#3A3F52",
                      marginTop: 16,
                      lineHeight: 1.6,
                    }}
                  >
                    By submitting, you agree to our privacy policy. This form
                    does not create an attorney-client relationship.
                  </p>
                </div>
              )}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};
