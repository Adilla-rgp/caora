"use client";

import type { RefObject } from "react";
import { Compass } from "./Compass";
import { Phrase, heroContainer, phraseClass } from "./Phrase";
import type { Drawing } from "./measure";

const px = (n: number) => `${Math.round(n)} px`;

/** Linhas de guia, cotas e nomes das letras, com as medidas reais da tela. */
function Guides({ d }: { d: Drawing }) {
  const first = d.rows[0];
  const last = d.rows[d.rows.length - 1];
  const small = d.width < 768;
  // A cota fica abaixo do botão "Ver por fora"
  const under = small ? last.base + last.x * 0.75 : Math.max(last.base + last.x * 0.62, last.base + 66);
  const side = d.right - (small ? 2 : 4);
  return (
    <>
      <g className="stroke-lilac" strokeOpacity={0.45}>
        {d.rows.map((r) => (
          <g key={r.base}>
            <path d={`M0 ${r.base}H${d.width}`} />
            <path d={`M${d.left} ${r.base - r.x}H${d.right}M${d.left} ${r.base - r.cap}H${d.right}`} strokeDasharray="3 6" />
          </g>
        ))}
      </g>
      <g className="stroke-lime" strokeWidth={1.25}>
        <path d={`M${side} ${first.base - first.cap}V${first.base}m-5 0h10m-10 ${-first.cap}h10`} />
        {!small && <path d={`M${d.dentro.x} ${under}H${d.dentro.right}M${d.dentro.x} ${under - 5}v10M${d.dentro.right} ${under - 5}v10`} />}
      </g>
      <g className="fill-paper font-sans" fontSize={small ? 12 : 15}>
        <text x={side + 5} y={first.base - first.cap - 12} textAnchor="end" className="fill-lime">
          {px(first.cap)}
        </text>
        {/* No celular, o compasso ocupa este espaço */}
        {!small && (
          <text x={d.left} y={first.base - first.cap - 22}>
            Bricolage Grotesque
          </text>
        )}
        <text x={d.dentro.x} y={under + (small ? 22 : 28)}>
          {small ? "Bricolage + Instrument" : "Instrument Serif, itálico"}
        </text>
        {!small && (
          <text x={d.dentro.right} y={under + 28} textAnchor="end" className="fill-lime">
            {px(d.dentro.width)}
          </text>
        )}
      </g>
    </>
  );
}

type Props = {
  open: boolean;
  drawing: Drawing | null;
  /** Trecho selecionado, como caminho de recorte. */
  selection: string;
  copyRef: RefObject<HTMLDivElement | null>;
  area: RefObject<HTMLElement | null>;
};

/** A mesma frase em desenho técnico. Só visual: quem usa leitor de tela fica com o título. */
export function Blueprint({ open, drawing, selection, copyRef, area }: Props) {
  return (
    <>
      <div
        aria-hidden
        className={`hero-blueprint pointer-events-none absolute inset-0 z-10 flex flex-col overflow-hidden bg-ink-2 text-ink-2 select-none ${open ? "is-open" : ""}`}
      >
        <div className="bg-grid-dark absolute inset-0" />
        <svg className="absolute inset-0 size-full">{drawing && <Guides d={drawing} />}</svg>
        <div className={`relative ${heroContainer}`}>
          <div ref={copyRef} className={`hero-outline ${phraseClass}`}>
            <Phrase copy accent="" />
          </div>
        </div>
        <svg className="absolute inset-0 size-full">
          {drawing && <Compass circles={drawing.circles} active={open} area={area} />}
        </svg>
        {selection && (
          <div className="absolute inset-0 flex flex-col bg-lime text-ink" style={{ clipPath: `path("${selection}")` }}>
            <div className={heroContainer}>
              <div className={phraseClass}>
                <Phrase copy accent="" />
              </div>
            </div>
          </div>
        )}
      </div>
      <span aria-hidden className={`hero-wipe pointer-events-none absolute inset-y-0 z-10 w-px bg-lime ${open ? "is-open" : ""}`} />
    </>
  );
}
