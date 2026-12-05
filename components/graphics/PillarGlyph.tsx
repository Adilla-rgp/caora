import type { PillarId } from "@/data/solutions";

const round = (n: number) => Math.round(n * 100) / 100;

/** Glifos geométricos próprios para cada pilar — sem ícones genéricos. */
export function PillarGlyph({ id, className = "" }: { id: PillarId; className?: string }) {
  const common = {
    viewBox: "0 0 240 240",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
    className,
    "aria-hidden": true,
  } as const;

  switch (id) {
    case "presenca":
      // Janela/interface emitindo sinais: presença que se expande
      return (
        <svg {...common}>
          {[110, 90, 70].map((r, i) => (
            <circle key={r} cx="120" cy="120" r={r} opacity={0.25 + i * 0.2} strokeDasharray={i === 0 ? "2 6" : undefined} />
          ))}
          <rect x="68" y="80" width="104" height="80" rx="3" fill="var(--color-ink)" />
          <line x1="68" y1="96" x2="172" y2="96" />
          <circle cx="78" cy="88" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="86" cy="88" r="2.2" fill="currentColor" stroke="none" />
          <rect x="80" y="108" width="46" height="8" fill="var(--glyph-tone)" stroke="none" />
          <line x1="80" y1="126" x2="158" y2="126" opacity="0.6" />
          <line x1="80" y1="136" x2="140" y2="136" opacity="0.6" />
          <rect x="80" y="144" width="22" height="8" />
        </svg>
      );
    case "software":
      // Camadas empilhadas: arquitetura de sistemas
      return (
        <svg {...common}>
          {[0, 1, 2].map((i) => {
            const y = 150 - i * 36;
            return (
              <path
                key={i}
                d={`M120 ${y - 34} L190 ${y} L120 ${y + 34} L50 ${y} Z`}
                fill={i === 2 ? "var(--glyph-tone)" : "var(--color-ink)"}
                stroke={i === 2 ? "var(--glyph-tone)" : "currentColor"}
                opacity={i === 2 ? 1 : 0.55 + i * 0.2}
              />
            );
          })}
          <path d="M120 112 L190 78" stroke="var(--color-ink)" opacity="0.6" />
          <path d="M120 112 L50 78" stroke="var(--color-ink)" opacity="0.6" />
          <line x1="120" y1="40" x2="120" y2="200" strokeDasharray="2 5" opacity="0.4" />
        </svg>
      );
    case "automacao":
      // Fluxo de nós: dados que circulam e se conectam
      return (
        <svg {...common}>
          <path d="M50 70 C 110 70, 100 170, 170 170" opacity="0.7" />
          <path d="M50 170 C 110 170, 100 70, 170 70" opacity="0.7" />
          <path d="M170 70 C 215 70, 215 170, 170 170" strokeDasharray="3 5" opacity="0.5" />
          {[
            [50, 70],
            [50, 170],
            [170, 70],
            [170, 170],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill="var(--color-ink)" />
          ))}
          <rect x="108" y="108" width="24" height="24" fill="var(--glyph-tone)" stroke="none" transform="rotate(45 120 120)" />
          <circle cx="50" cy="70" r="3" fill="currentColor" stroke="none" />
          <circle cx="170" cy="170" r="3" fill="currentColor" stroke="none" />
        </svg>
      );
    case "consultoria":
      // Mira de diagnóstico: identificar o ponto certo
      return (
        <svg {...common}>
          <circle cx="120" cy="120" r="88" opacity="0.4" />
          <circle cx="120" cy="120" r="56" />
          <line x1="20" y1="120" x2="220" y2="120" opacity="0.5" strokeDasharray="2 5" />
          <line x1="120" y1="20" x2="120" y2="220" opacity="0.5" strokeDasharray="2 5" />
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2;
            const r1 = 88;
            const r2 = i % 6 === 0 ? 100 : 94;
            return (
              <line
                key={i}
                x1={round(120 + Math.cos(a) * r1)}
                y1={round(120 + Math.sin(a) * r1)}
                x2={round(120 + Math.cos(a) * r2)}
                y2={round(120 + Math.sin(a) * r2)}
                opacity="0.6"
              />
            );
          })}
          <rect x="140" y="86" width="20" height="20" fill="var(--glyph-tone)" stroke="none" />
          <line x1="120" y1="120" x2="150" y2="96" />
        </svg>
      );
  }
}
