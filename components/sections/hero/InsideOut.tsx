"use client";

import { useState, type CSSProperties } from "react";
import { MoveHorizontal } from "lucide-react";

const alt =
  "Site da Barro, projeto conceitual da Caora: um vaso de barro ao lado do título Feito à mão, sem pressa. Metade da imagem mostra a página pronta e a outra metade, o desenho da estrutura.";

function Layer({ name, hidden, className = "" }: { name: "fora" | "dentro"; hidden?: boolean; className?: string }) {
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={`/abertura/${name}-computador.webp`} />
      <img
        src={`/abertura/${name}-celular.webp`}
        alt={hidden ? "" : alt}
        fetchPriority="high"
        draggable={false}
        className={`absolute inset-0 size-full object-cover select-none ${className}`}
      />
    </picture>
  );
}

/** A mesma página por fora (pronta) e por dentro (estrutura), com divisória móvel. */
export function InsideOut({ className = "" }: { className?: string }) {
  // null = posição inicial, definida no CSS: a divisória corta o vaso ao meio.
  const [pos, setPos] = useState<number | null>(null);

  return (
    <div
      className={`inside-out relative overflow-hidden ${className}`}
      style={pos === null ? undefined : ({ "--corte": `${pos}%` } as CSSProperties)}
    >
      <Layer name="fora" />
      <div className="inside-out-layer absolute inset-0">
        <Layer name="dentro" hidden />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos ?? 62}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Comparar a página por fora e por dentro"
        aria-valuetext={pos === null ? "Metade pronta, metade estrutura" : `${pos}% da página pronta`}
        className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
      <span aria-hidden className="inside-out-line pointer-events-none absolute inset-y-0 w-px bg-lime" />
      <span
        aria-hidden
        className="inside-out-line pointer-events-none absolute bottom-6 -ml-[22px] inline-flex size-11 items-center justify-center rounded-full bg-lime text-ink peer-focus-visible:ring-4 peer-focus-visible:ring-paper md:bottom-8"
      >
        <MoveHorizontal className="size-5" />
      </span>
    </div>
  );
}
