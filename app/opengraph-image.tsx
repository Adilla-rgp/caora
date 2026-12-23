import { ImageResponse } from "next/og";

export const alt = "Caora — Bonito por fora. Sólido por dentro.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const rails = Array.from({ length: 11 }, (_, i) => i);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#1e0f33",
          color: "#f6f1e9",
          position: "relative",
        }}
      >
        {rails.map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 640,
              right: 0,
              top: 28 + i * 56,
              height: 1,
              background: "linear-gradient(to right, rgba(215,242,107,0), rgba(215,242,107,0.35))",
            }}
          />
        ))}
        <div style={{ display: "flex", alignItems: "flex-end", fontSize: 52, fontWeight: 700, letterSpacing: -3 }}>
          caora
          <div style={{ width: 12, height: 12, background: "#d7f26b", marginLeft: 4, marginBottom: 12 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          <span>Bonito por fora.</span>
          <span style={{ color: "#d7f26b" }}>Sólido por dentro.</span>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#aba0c4", letterSpacing: 2, textTransform: "uppercase" }}>
          Design · Sistemas · Apps · Atendimento 24h
        </div>
      </div>
    ),
    size,
  );
}
