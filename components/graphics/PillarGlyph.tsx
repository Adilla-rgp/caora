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
    case "design":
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
    case "atendimento":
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
    case "prototipo":
      // Rascunho tracejado que vira tela pronta
      return (
        <svg {...common}>
          <circle cx="120" cy="120" r="104" opacity="0.25" strokeDasharray="2 6" />
          <rect x="52" y="56" width="92" height="104" rx="3" opacity="0.6" strokeDasharray="4 6" />
          <line x1="66" y1="76" x2="112" y2="76" opacity="0.5" strokeDasharray="4 6" />
          <line x1="66" y1="92" x2="92" y2="92" opacity="0.5" strokeDasharray="4 6" />
          <rect x="94" y="82" width="92" height="104" rx="3" fill="var(--color-ink)" />
          <line x1="108" y1="102" x2="172" y2="102" />
          <line x1="108" y1="116" x2="150" y2="116" opacity="0.6" />
          <rect x="108" y="132" width="64" height="14" opacity="0.6" />
          <rect x="108" y="156" width="36" height="14" fill="var(--glyph-tone)" stroke="none" />
        </svg>
      );
    case "sistemas":
      // Módulos ligados entre si, com um no centro
      return (
        <svg {...common}>
          <circle cx="120" cy="120" r="104" opacity="0.25" strokeDasharray="2 6" />
          <path d="M70 70 H170 V170 H70 Z M120 70 V170 M70 120 H170" opacity="0.5" />
          {[70, 120, 170].flatMap((y) =>
            [70, 120, 170].map((x) => {
              const center = x === 120 && y === 120;
              const s = center ? 18 : 12;
              return (
                <rect
                  key={`${x}-${y}`}
                  x={x - s}
                  y={y - s}
                  width={s * 2}
                  height={s * 2}
                  fill={center ? "var(--glyph-tone)" : "var(--color-ink)"}
                  stroke={center ? "none" : "currentColor"}
                />
              );
            }),
          )}
        </svg>
      );
  }
}
