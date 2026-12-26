import { ImageResponse } from "next/og";

export const alt = "KIYODEV | Khối Kỹ thuật Phần mềm & R&D Hệ thống lõi";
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
          background: "#f4f3ee",
          color: "#0e1116",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "2px solid #d6d5ce",
            paddingBottom: 24,
          }}
        >
          <div
            style={{
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: "#0e1116",
            }}
          >
            KIYODEV
          </div>
          <div style={{ fontSize: 20, color: "#1d4ed8", fontWeight: 600 }}>
            kiyodev.com
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              maxWidth: 960,
            }}
          >
            Kiến tạo hệ thống lõi. Vận hành ở quy mô thật.
          </div>
          <div style={{ fontSize: 26, color: "#4b5563", maxWidth: 920 }}>
            amdrive · EdgeCloud · KiPay · Kishop · KiyoMC · KIYO SSO &amp; ERP
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #d6d5ce",
            paddingTop: 22,
            fontSize: 20,
            color: "#6b7280",
          }}
        >
          <span>Tận tâm trong từng dòng code.</span>
          <span>Engineering Division of KIYO</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
