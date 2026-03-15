import React from "react";

export class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError)
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0B0F1A",
            color: "#F0EDE6",
            fontFamily: "DM Sans, sans-serif",
            textAlign: "center",
            padding: "2rem",
          }}
        >
          <div>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 32,
                marginBottom: 12,
              }}
            >
              Something went wrong
            </h2>
            <p style={{ color: "#8A8FA8" }}>
              Please refresh the page or contact our office directly.
            </p>
          </div>
        </div>
      );
    return this.props.children;
  }
}
