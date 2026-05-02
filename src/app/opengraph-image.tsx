import { ImageResponse } from "next/og";

export const alt = "TechVanta Labs";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #eff6ff 0%, #ffffff 45%, #dbeafe 100%)",
          padding: 64,
          color: "#020617",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 9999,
              background: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: 34,
              fontWeight: 700,
              boxShadow: "0 20px 50px rgba(37, 99, 235, 0.18)",
            }}
          >
            TL
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.04em" }}>
              TechVanta Labs
            </div>
            <div style={{ fontSize: 18, color: "#475569", marginTop: 6 }}>
              Premium Digital Solutions
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 820 }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.24em",
              color: "#2563eb",
              textTransform: "uppercase",
            }}
          >
            Software, Web, Mobile, ERP
          </div>
          <div
            style={{
              fontSize: 66,
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: "-0.06em",
            }}
          >
            Built for clarity, scale, and long-term growth.
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.4, color: "#334155" }}>
            Custom software and digital products designed around real business needs.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#475569",
          }}
        >
          <span>Bhopal, India</span>
          <span>techvanta-labs.vercel.app</span>
        </div>
      </div>
    ),
    size
  );
}
