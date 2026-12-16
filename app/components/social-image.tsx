import { ImageResponse } from "next/og";

export const alt = "Muhammad Said — Good ideas. Thoughtfully built.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 72,
        background: "#f7f6f2",
        color: "#252820",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        <div style={{ fontSize: 24 }}>MUHAMMAD SAID / WEB DEVELOPER</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 80,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -4,
          }}
        >
          <span>Good ideas.</span>
          <span>Thoughtfully</span>
          <span style={{ color: "#ac4c2d" }}>built.</span>
        </div>
        <div style={{ fontSize: 22 }}>
          Thoughtful interfaces. Solid foundations.
        </div>
      </div>
      <svg width="280" height="280" viewBox="0 0 256 256" fill="#252820">
        <path d="M32 40H64L128 104L192 40H224V216H184V104L128 160L72 104V216H32Z" />
      </svg>
    </div>,
    size,
  );
}
