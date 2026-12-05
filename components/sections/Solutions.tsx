"use client";

import { useId, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Plus } from "lucide-react";
import { capabilities, pillars, type Pillar } from "@/data/solutions";
import { PillarGlyph } from "@/components/graphics/PillarGlyph";
import { Marquee } from "@/components/ui/Marquee";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const toneVar: Record<Pillar["tone"], string> = {
  lime: "var(--color-lime)",
  sky: "var(--color-sky)",
  coral: "var(--color-coral)",
  sand: "var(--color-sand)",
};

function ServiceList({ pillar }: { pillar: Pillar }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {pillar.services.map((s) => (
        <li key={s} className="flex items-center gap-3 border-b border-white/10 py-3 text-[0.98rem] text-paper/90">
          <span aria-hidden className="size-1.5 shrink-0" style={{ background: toneVar[pillar.tone] }} />
          {s}
        </li>
      ))}
    </ul>
  );
}

export function Solutions() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const current = pillars[active];

  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="relative overflow-hidden bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="02">Soluções</SectionLabel>
            <Reveal>
              <h2 id="solucoes-title" className="display mt-8 text-[clamp(2.8rem,8vw,7.5rem)] text-paper">
                Da ideia à <span className="serif-accent text-lime">solução.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal className="md:col-span-4" delay={0.1}>
            <p className="max-w-[36ch] leading-relaxed text-mist">
              Quatro frentes de atuação que se complementam — do primeiro contato digital até
              sistemas que sustentam a operação.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* Lista de pilares */}
          <ul className="lg:col-span-6">
            {pillars.map((p, i) => {
              const isActive = i === active;
              const panelId = `${uid}-panel-${p.id}`;
              return (
                <li key={p.id} className="border-t border-white/12 last:border-b">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => {
                      if (window.matchMedia("(min-width: 1024px)").matches) setActive(i);
                    }}
                    className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-3 py-6 text-left md:grid-cols-[4.5rem_1fr_auto] md:py-8"
                    style={{ ["--glyph-tone" as string]: toneVar[p.tone] }}
                  >
                    <span
                      className={`label-mono transition-colors duration-300 ${isActive ? "" : "text-mist"}`}
                      style={isActive ? { color: toneVar[p.tone] } : undefined}
                    >
                      {p.index}
                    </span>
                    <span>
                      <span
                        className={`block font-display text-[1.65rem] leading-[1.02] font-semibold tracking-[-0.035em] transition-[color,transform] duration-500 ease-[var(--ease-out-expo)] md:text-[2.4rem] ${
                          isActive ? "translate-x-1 text-paper" : "text-paper/45 group-hover:text-paper/80"
                        }`}
                      >
                        {p.title}
                      </span>
                      <span className="label-mono mt-2 block text-mist">{p.kicker}</span>
                    </span>
                    <Plus
                      aria-hidden
                      className={`size-5 text-mist transition-transform duration-500 lg:hidden ${isActive ? "rotate-45" : ""}`}
                    />
                    <span
                      aria-hidden
                      className={`hidden h-px transition-all duration-500 ease-[var(--ease-out-expo)] lg:block ${isActive ? "w-14" : "w-0"}`}
                      style={{ background: toneVar[p.tone] }}
                    />
                  </button>

                  {/* Painel inline — mobile/tablet */}
                  <div id={panelId} className="lg:hidden">
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <m.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-8 pl-0 md:pl-[4.5rem]">
                            <p className="max-w-[52ch] text-[1.05rem] leading-relaxed text-paper/85">{p.description}</p>
                            <div className="mt-6">
                              <ServiceList pillar={p} />
                            </div>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Painel de detalhe — desktop */}
          <div className="hidden lg:col-span-6 lg:block" aria-live="polite">
            <div
              className="bg-grid-dark sticky top-28 overflow-hidden rounded-[4px] bg-ink-2 p-10 ring-1 ring-white/10"
              style={{ ["--glyph-tone" as string]: toneVar[current.tone] }}
            >
              <AnimatePresence mode="wait">
                <m.div
                  key={current.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-start justify-between gap-6">
                    <p className="label-mono" style={{ color: toneVar[current.tone] }}>
                      Pilar {current.index} / 04
                    </p>
                    <PillarGlyph id={current.id} className="size-40 shrink-0 text-paper/80 xl:size-48" />
                  </div>
                  <h3 className="mt-2 max-w-[18ch] font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.035em] text-paper">
                    {current.title}
                  </h3>
                  <p className="mt-5 max-w-[48ch] text-[1.08rem] leading-relaxed text-paper/80">{current.description}</p>
                  <div className="mt-8">
                    <ServiceList pillar={current} />
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <p className="mt-14 max-w-[60ch] text-[0.95rem] leading-relaxed text-mist">
          <span className="text-paper">Identidade visual, branding, comunicação e marketing</span> — quando o
          projeto pede, trabalhamos com parceiros especializados.
        </p>
      </div>

      <Marquee
        items={capabilities}
        className="border-y border-white/10 py-6 font-display text-[1.6rem] font-medium tracking-[-0.03em] text-paper/70 md:text-[2.2rem]"
      />
    </section>
  );
}
