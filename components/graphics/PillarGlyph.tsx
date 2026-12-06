import type { PillarId } from "@/data/solutions";

/** Glifos geométricos próprios para cada serviço — sem ícones genéricos. */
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
    case "sites":
      // Janela/interface emitindo sinais: presença que atrai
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
    case "whatsapp":
      // Conversa que vira agenda: balões e a grade de horários
      return (
        <svg {...common}>
          <circle cx="120" cy="120" r="104" opacity="0.25" strokeDasharray="2 6" />
          <path d="M44 62 h96 a6 6 0 0 1 6 6 v38 a6 6 0 0 1 -6 6 h-70 l-16 14 v-14 h-10 a6 6 0 0 1 -6 -6 v-38 a6 6 0 0 1 6 -6 z" fill="var(--color-ink)" />
          <line x1="58" y1="80" x2="126" y2="80" opacity="0.6" />
          <line x1="58" y1="94" x2="104" y2="94" opacity="0.6" />
          <path d="M196 128 h-80 a6 6 0 0 0 -6 6 v34 a6 6 0 0 0 6 6 h56 l16 14 v-14 h8 a6 6 0 0 0 6 -6 v-34 a6 6 0 0 0 -6 -6 z" fill="var(--color-ink)" />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={124 + i * 16}
              y="142"
              width="10"
              height="10"
              fill={i === 2 ? "var(--glyph-tone)" : "none"}
              stroke={i === 2 ? "none" : "currentColor"}
              opacity={i === 2 ? 1 : 0.6}
            />
          ))}
          <line x1="124" y1="162" x2="182" y2="162" opacity="0.4" />
        </svg>
      );
    case "lgpd":
      // Camadas de proteção em volta de um núcleo: dados guardados
      return (
        <svg {...common}>
          <circle cx="120" cy="120" r="104" opacity="0.25" strokeDasharray="2 6" />
          {[78, 58, 38].map((h, i) => (
            <rect
              key={h}
              x={120 - h}
              y={120 - h}
              width={h * 2}
              height={h * 2}
              transform="rotate(45 120 120)"
              fill={i === 2 ? "var(--color-ink)" : "none"}
              opacity={0.35 + i * 0.25}
            />
          ))}
          <rect x="106" y="116" width="28" height="22" fill="var(--glyph-tone)" stroke="none" />
          <path d="M111 116 v-8 a9 9 0 0 1 18 0 v8" />
          <line x1="20" y1="120" x2="44" y2="120" opacity="0.5" strokeDasharray="2 5" />
          <line x1="196" y1="120" x2="220" y2="120" opacity="0.5" strokeDasharray="2 5" />
        </svg>
      );
  }
}
