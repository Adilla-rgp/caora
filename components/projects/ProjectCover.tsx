import type { Project } from "@/data/projects";

/**
 * Arte de capa TEMPORÁRIA e abstrata para projetos sem imagens reais.
 * Não simula telas do produto. Para substituir, adicione imagens em
 * `images` no arquivo data/projects.ts — o ProjectMedia passa a usá-las.
 */

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r2 = (n: number) => Math.round(n * 100) / 100;

function Orbit() {
  const rand = rng(7);
  const nodes = Array.from({ length: 26 }, (_, i) => {
    const ring = 1 + (i % 4);
    const a = rand() * Math.PI * 2;
    return { x: r2(400 + Math.cos(a) * ring * 78), y: r2(300 + Math.sin(a) * ring * 46), ring, s: 2 + rand() * 4 };
  });
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <rect width="800" height="600" fill="var(--color-ink-3)" />
      <g fill="none" stroke="var(--color-paper)" strokeOpacity="0.16">
        {[1, 2, 3, 4, 5].map((k) => (
          <ellipse key={k} cx="400" cy="300" rx={k * 78} ry={k * 46} />
        ))}
      </g>
      <g stroke="var(--color-lime)" strokeOpacity="0.45" strokeWidth="1">
        {nodes.slice(0, 9).map((n, i) => (
          <line key={i} x1="400" y1="300" x2={n.x} y2={n.y} />
        ))}
      </g>
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={r2(n.s)} fill={i < 9 ? "var(--color-lime)" : "var(--color-paper)"} fillOpacity={i < 9 ? 1 : 0.5} />
      ))}
      <circle cx="400" cy="300" r="18" fill="var(--color-lime)" />
      <circle cx="400" cy="300" r="32" fill="none" stroke="var(--color-lime)" strokeOpacity="0.5" />
    </svg>
  );
}

function Cells() {
  const rand = rng(21);
  const cells: { x: number; y: number; r: number; n: number; hi: boolean }[] = [];
  for (let gy = 0; gy < 9; gy++) {
    for (let gx = 0; gx < 12; gx++) {
      const x = gx * 72 + (gy % 2) * 36 + (rand() - 0.5) * 22;
      const y = gy * 70 + (rand() - 0.5) * 22;
      cells.push({ x: r2(x), y: r2(y), r: r2(26 + rand() * 12), n: r2(5 + rand() * 6), hi: rand() > 0.9 });
    }
  }
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <rect width="800" height="600" fill="var(--color-sand)" />
      {cells.map((c, i) => (
        <g key={i}>
          <circle cx={c.x} cy={c.y} r={c.r} fill={c.hi ? "var(--color-coral)" : "none"} fillOpacity={c.hi ? 0.55 : 0} stroke="var(--color-ink)" strokeOpacity="0.28" />
          <circle cx={c.x} cy={c.y} r={c.n} fill="var(--color-ink)" fillOpacity={c.hi ? 0.9 : 0.55} />
        </g>
      ))}
      <circle cx="520" cy="300" r="150" fill="none" stroke="var(--color-ink)" strokeWidth="2" />
      <circle cx="520" cy="300" r="164" fill="none" stroke="var(--color-ink)" strokeOpacity="0.3" strokeDasharray="2 8" />
    </svg>
  );
}

function Grid() {
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <rect width="800" height="600" fill="var(--color-ink-2)" />
      <g stroke="var(--color-paper)" strokeOpacity="0.1">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 72} y1="0" x2={i * 72} y2="600" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 72} x2="800" y2={i * 72} />
        ))}
      </g>
      <rect x="360" y="216" width="72" height="72" fill="var(--color-lime)" />
    </svg>
  );
}

export function ProjectCover({ variant }: { variant: Project["cover"] }) {
  if (variant === "orbit") return <Orbit />;
  if (variant === "cells") return <Cells />;
  return <Grid />;
}
