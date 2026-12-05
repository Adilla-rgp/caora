import { ImageResponse } from "next/og";

export const alt = "Caora — Transformamos desafios em soluções digitais.";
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
          background: "#0a1128",
          color: "#f3f1ea",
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
              background: "linear-gradient(to right, rgba(200,244,60,0), rgba(200,244,60,0.35))",
            }}
          />
        ))}
        <div style={{ display: "flex", alignItems: "flex-end", fontSize: 52, fontWeight: 700, letterSpacing: -3 }}>
          caora
          <div style={{ width: 12, height: 12, background: "#c8f43c", marginLeft: 4, marginBottom: 12 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          <span>Transformamos desafios</span>
          <span style={{ display: "flex" }}>
            em&nbsp;<span style={{ color: "#c8f43c" }}>soluções digitais.</span>
          </span>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#98a1b8", letterSpacing: 2, textTransform: "uppercase" }}>
          Software · Automação · IA · Experiências web
        </div>
      </div>
    ),
    size,
  );
}
