"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { capabilities, onRequest, pillars, type Pillar } from "@/data/solutions";
import { PillarGlyph } from "@/components/graphics/PillarGlyph";
import { Marquee } from "@/components/ui/Marquee";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const toneVar: Record<Pillar["tone"], string> = {
  lime: "var(--color-lime)",
  lilac: "var(--color-lilac)",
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
  const total = String(pillars.length).padStart(2, "0");

  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="relative overflow-hidden bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="02">Serviços</SectionLabel>
            <Reveal>
              <h2 id="solucoes-title" className="display mt-8 text-[clamp(2.8rem,8vw,7.5rem)] text-paper">
                Três serviços. <span className="serif-accent text-lime">Um cuidado.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal className="md:col-span-4" delay={0.1}>
            <p className="max-w-[36ch] leading-relaxed text-mist">
              Para qualquer negócio que atende pessoas: ser encontrado, responder na hora e cuidar
              bem dos dados de quem confia em você.
            </p>
          </Reveal>
        </div>

        {/*
          Cada serviço aparece uma única vez no HTML. No celular o painel abre abaixo do
          título; no desktop os painéis ocupam a mesma célula, na coluna da direita.
        */}
        <ul className="mt-16 md:mt-24 lg:grid lg:grid-cols-2 lg:grid-rows-[auto_auto_auto_1fr] lg:gap-x-12">
          {pillars.map((p, i) => {
            const isActive = i === active;
            const panelId = `${uid}-panel-${p.id}`;
            return (
              <li
                key={p.id}
                className="border-t border-white/12 last:border-b lg:contents"
                style={{ ["--glyph-tone" as string]: toneVar[p.tone] }}
              >
                <h3
                  className={`lg:col-start-1 lg:border-t lg:border-white/12 ${i === pillars.length - 1 ? "lg:border-b" : ""}`}
                  style={{ gridRowStart: i + 1 }}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => {
                      if (window.matchMedia("(min-width: 1024px)").matches) setActive(i);
                    }}
                    className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-3 py-6 text-left md:grid-cols-[4.5rem_1fr_auto] md:py-8"
                  >
                    <span
                      className={`label-mono transition-colors duration-300 ${isActive ? "" : "text-mist"}`}
                      style={isActive ? { color: toneVar[p.tone] } : undefined}
                    >
                      {p.index}
                    </span>{" "}
                    <span>
                      <span
                        className={`block font-display text-[1.65rem] leading-[1.02] font-semibold tracking-[-0.035em] transition-[color,transform] duration-500 ease-[var(--ease-out-expo)] md:text-[2.4rem] ${
                          isActive ? "translate-x-1 text-paper" : "text-paper/45 group-hover:text-paper/80"
                        }`}
                      >
                        {p.title}
                      </span>{" "}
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
                </h3>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity,visibility,translate] duration-500 ease-[var(--ease-out-expo)] lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:grid-rows-[1fr] ${
                    isActive ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0 lg:translate-y-4"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="pb-8 md:pl-[4.5rem] lg:h-full lg:rounded-[4px] lg:bg-ink-2 lg:bg-[linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.045)_1px,transparent_1px)] lg:bg-[size:72px_72px] lg:p-10 lg:ring-1 lg:ring-white/10 lg:ring-inset">
                      <div aria-hidden className="hidden lg:block">
                        <div className="flex items-start justify-between gap-6">
                          <p className="label-mono" style={{ color: toneVar[p.tone] }}>
                            Serviço {p.index} / {total}
                          </p>
                          <PillarGlyph id={p.id} className="size-40 shrink-0 text-paper/80 xl:size-48" />
                        </div>
                        <p className="mt-2 mb-5 max-w-[18ch] font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.035em] text-paper">
                          {p.title}
                        </p>
                      </div>
                      <p className="max-w-[52ch] text-[1.05rem] leading-relaxed text-paper/85 lg:max-w-[48ch] lg:text-[1.08rem] lg:text-paper/80">
                        {p.description}
                      </p>
                      <div className="mt-6 lg:mt-8">
                        <ServiceList pillar={p} />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-14 max-w-[60ch] text-[0.95rem] leading-relaxed text-mist">
          {onRequest}: projetos sob consulta.
        </p>
      </div>

      <Marquee
        items={capabilities}
        className="border-y border-white/10 py-6 font-display text-[1.6rem] font-medium tracking-[-0.03em] text-paper/70 md:text-[2.2rem]"
      />
    </section>
  );
}
