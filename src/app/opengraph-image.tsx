import { ImageResponse } from "next/og";

export const alt = "KIYODEV — Sovereign Software Engineering & Systems R&D";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(139,92,246,0.28), transparent 45%), radial-gradient(circle at 20% 85%, rgba(34,211,238,0.22), transparent 45%), #04060c",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: "0.14em",
            }}
          >
            <span style={{ color: "#ffffff" }}>KIYO</span>
            <span style={{ color: "#22d3ee" }}>DEV</span>
          </div>
          <div
            style={{
              border: "1px solid rgba(34,211,238,0.4)",
              background: "rgba(34,211,238,0.1)",
              color: "#a5f3fc",
              padding: "8px 18px",
              borderRadius: 999,
              fontSize: 18,
              letterSpacing: "0.1em",
            }}
          >
            SOVEREIGN ENGINEERING &amp; R&amp;D
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.12,
              maxWidth: 980,
            }}
          >
            Kiến tạo hệ thống lõi từ tầng Silicon đến Giao diện.
          </div>
          <div style={{ fontSize: 26, color: "#94a3b8", maxWidth: 920 }}>
            Rust GPU · EdgeCloud WAF · KiPay VietQR · Kishop E2EE · KiyoMC Cloud · KIYO SSO
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 24,
            fontSize: 20,
            color: "#64748b",
          }}
        >
          <span>Tận tâm trong từng dòng code.</span>
          <span style={{ color: "#38bdf8" }}>kiyodev.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
