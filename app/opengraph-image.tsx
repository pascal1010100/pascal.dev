import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Pascal.dev, laboratorio de diseño";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, color: "#eef2ef", backgroundColor: "#10151b" }}>
      <div style={{ display: "flex", color: "#c7f66c", fontSize: 42, fontWeight: 700 }}>Pascal.dev</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 108, fontWeight: 800, lineHeight: 1, letterSpacing: -7 }}>
        <span>Laboratorio</span><span>de diseño.</span>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#b8c3c8" }}>Experimentos de diseño y código creativo para la web</div>
    </div>,
    size,
  );
}
