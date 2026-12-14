import { ImageResponse } from "next/og";

// Build-time social share image (1200×630) — generated from code, no asset needed.
// Latin-only text to stay safe with the default font.
export const alt = "Nivora — software product studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #1f3d2f 0%, #2f6b4f 55%, #285c44 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 128, fontWeight: 800, letterSpacing: -3 }}>
          Nivora
        </div>
        <div style={{ fontSize: 42, opacity: 0.92, marginTop: 8 }}>
          Software product studio
        </div>
        <div style={{ fontSize: 30, opacity: 0.78, marginTop: 24 }}>
          Software engineering portfolio
        </div>
      </div>
    ),
    { ...size }
  );
}
