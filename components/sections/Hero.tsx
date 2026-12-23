"use client";

import { useEffect, useRef, useState } from "react";
import { getPrimaryContact } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Blueprint } from "./hero/Blueprint";
import { measure, type Drawing } from "./hero/measure";
import { Phrase, heroContainer, phraseClass } from "./hero/Phrase";

/**
 * Abertura: a frase da Caora ocupa a tela, em fundo creme.
 * O quadrado lima no fim da frase (ou selecionar a frase) mostra o desenho por dentro.
 */
export function Hero() {
  const cta = getPrimaryContact();
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [drawing, setDrawing] = useState<Drawing | null>(null);
  const [dot, setDot] = useState<{ x: number; y: number; size: number } | null>(null);
  const [pinned, setPinned] = useState(false);
  const [selection, setSelection] = useState("");
  const open = pinned || selection !== "";
  // Área de toque em volta do quadrado
  const target = Math.max(44, (dot?.size ?? 0) + 16);

  // Medidas da frase, refeitas quando a tela muda de tamanho ou a fonte carrega
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const update = () => {
      if (!copy.current) return;
      const next = measure(el, copy.current);
      setDrawing(next);
      const s = el.getBoundingClientRect();
      // A posição vem da cópia parada: a frase ainda pode estar subindo na entrada.
      const mark = copy.current.querySelector('[data-line="dentro"] > span:last-child')?.getBoundingClientRect();
      if (mark) setDot({ x: mark.x - s.x + mark.width / 2, y: mark.y - s.y + mark.height / 2, size: mark.width });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    document.fonts.ready.then(update);
    return () => observer.disconnect();
  }, []);

  // Selecionar a frase também abre o desenho; o trecho continua marcado em lima
  useEffect(() => {
    let timer = 0;
    const onSelect = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const s = section.current?.getBoundingClientRect();
        const box = title.current?.getBoundingClientRect();
        const sel = document.getSelection();
        if (!s || !box || !title.current || !sel || sel.isCollapsed || !sel.rangeCount || !sel.toString().trim()) {
          setSelection("");
          return;
        }
        const range = sel.getRangeAt(0);
        if (!range.intersectsNode(title.current)) {
          setSelection("");
          return;
        }
        const path = [...title.current.querySelectorAll("[data-line]")]
          .flatMap((line) => {
            const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
            const rects: DOMRect[] = [];
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              if (!range.intersectsNode(node) || node.parentElement?.classList.contains("sr-only")) continue;
              const part = document.createRange();
              part.selectNodeContents(node);
              if (range.startContainer === node) part.setStart(node, range.startOffset);
              if (range.endContainer === node) part.setEnd(node, range.endOffset);
              rects.push(...part.getClientRects());
            }
            return rects;
          })
          .filter((r) => r.width > 1)
          .map((r) => `M${r.x - s.x} ${r.y - s.y}h${r.width}v${r.height}h${-r.width}Z`)
          .join("");
        setSelection(path);
      }, 180);
    };
    document.addEventListener("selectionchange", onSelect);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("selectionchange", onSelect);
    };
  }, []);

  // O menu do topo troca de cor junto com o fundo
  useEffect(() => {
    document.documentElement.toggleAttribute("data-por-dentro", open);
    return () => document.documentElement.removeAttribute("data-por-dentro");
  }, [open]);

  return (
    <section
      ref={section}
      id="inicio"
      aria-labelledby="hero-title"
      className={`relative isolate flex min-h-svh flex-col overflow-hidden bg-paper text-ink ${open ? "" : "on-paper"}`}
    >
      <Blueprint open={open} drawing={drawing} selection={selection} copyRef={copy} area={section} />

      <div className={heroContainer}>
        <h1 ref={title} id="hero-title" className={phraseClass}>
          <Phrase />
        </h1>

        <div
          className={`relative z-20 mt-10 flex animate-fade flex-col gap-6 border-t pt-6 transition-colors duration-700 [animation-delay:500ms] md:flex-row md:items-center md:justify-between md:gap-8 md:pt-7 ${
            open ? "border-white/20" : "border-ink/20"
          }`}
        >
          <p
            className={`max-w-[42ch] text-[1.1rem] leading-relaxed transition-colors duration-200 md:text-[1.2rem] ${
              open ? "text-paper/85 delay-700" : "text-slate delay-300"
            }`}
          >
            Criamos identidades, sites, sistemas e apps. E levamos ao ar o que você começou com IA.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-3">
            <ButtonLink href={cta.href} external={cta.external} variant={open ? "primary" : "ink"}>
              {cta.label}
            </ButtonLink>
            <a
              href="#projetos"
              className={`py-2 text-[0.98rem] font-medium underline underline-offset-[6px] transition-colors duration-300 ${
                open ? "text-paper delay-200 decoration-white/35 hover:decoration-paper" : "decoration-ink/30 delay-500 hover:decoration-ink"
              }`}
            >
              Ver projetos
            </a>
          </div>
        </div>
      </div>

      {dot && (
        <button
          type="button"
          aria-pressed={pinned}
          onClick={() => {
            // Fecha também quando o desenho foi aberto pela seleção
            if (selection) document.getSelection()?.removeAllRanges();
            setSelection("");
            setPinned(!open);
          }}
          className={`group absolute z-20 animate-fade text-[0.9rem] font-medium whitespace-nowrap transition-colors duration-200 [animation-delay:900ms] ${
            open ? "text-paper delay-300" : "text-ink delay-500"
          }`}
          style={{ left: dot.x - target / 2, top: dot.y - target / 2, width: target, height: target }}
        >
          <span aria-hidden className="hero-dot absolute" style={{ inset: (target - dot.size - 16) / 2 }} />
          <span className="absolute top-[calc(100%+0.35rem)] left-1/2 -translate-x-1/2 py-1 underline decoration-current/35 underline-offset-4 group-hover:decoration-current max-md:-translate-x-[70%]">
            {open ? "Ver por fora" : "Ver por dentro"}
          </span>
        </button>
      )}
    </section>
  );
}
