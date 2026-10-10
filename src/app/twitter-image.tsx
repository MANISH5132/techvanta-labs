import { ImageResponse } from "next/og";

export const alt = "TechVanta Labs";
export const size = {
  width: 1600,
  height: 900,
};
export const contentType = "image/png";

export default function TwitterImage() {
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
            "radial-gradient(circle at top left, rgba(59,130,246,0.18), transparent 34%), linear-gradient(135deg, #ffffff 0%, #eff6ff 48%, #dbeafe 100%)",
          padding: 72,
          color: "#020617",
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 9999,
              background: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: 38,
              fontWeight: 700,
              boxShadow: "0 24px 60px rgba(37, 99, 235, 0.18)",
            }}
          >
            TL
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.05em" }}>
              TechVanta Labs
            </div>
            <div style={{ fontSize: 20, color: "#475569", marginTop: 6 }}>
              Premium Digital Solutions
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26, maxWidth: 1000 }}>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.24em",
              color: "#2563eb",
              textTransform: "uppercase",
            }}
          >
            Custom Software | Web | Mobile | ERP
          </div>
          <div
            style={{
              fontSize: 80,
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: "-0.06em",
            }}
          >
            Built for modern business growth.
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.4, color: "#334155" }}>
            Clear, scalable, and reliable digital products for teams that need results.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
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
