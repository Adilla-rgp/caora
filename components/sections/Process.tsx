"use client";

import { useRef } from "react";
import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { processSteps } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section aria-labelledby="processo-title" className="on-paper bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <SectionLabel index="05" tone="light">
          Processo
        </SectionLabel>
        <Reveal>
          <h2 id="processo-title" className="display mt-8 max-w-[16ch] text-[clamp(2.4rem,6vw,5.6rem)]">
            Prazo fechado, preço fechado, <span className="serif-accent text-slate">resultado medido.</span>
          </h2>
        </Reveal>

        <ol ref={ref} className="relative mt-16 grid gap-12 md:mt-24 lg:grid-cols-4 lg:gap-8">
          {/* Linha de progresso — horizontal no desktop, vertical no mobile */}
          <div aria-hidden className="absolute top-0 left-[7px] h-full w-px bg-ink/15 lg:top-[7px] lg:left-0 lg:h-px lg:w-full">
            <m.div
              className="h-full w-full origin-top bg-ink lg:hidden"
              style={{ scaleY: progress }}
            />
            <m.div
              className="hidden h-full w-full origin-left bg-ink lg:block"
              style={{ scaleX: progress }}
            />
          </div>

          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.index} delay={i * 0.08} className="relative pl-10 lg:pt-12 lg:pl-0">
              <span aria-hidden className="absolute top-1 left-0 size-[15px] border border-ink bg-paper lg:top-0">
                <span className="absolute inset-[3px] bg-ink" />
              </span>
              <p className="font-display text-[4.5rem] leading-none font-semibold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--color-ink)] md:text-[5.5rem]">
                {s.index}
              </p>
              <h3 className="mt-3 font-display text-[1.7rem] font-semibold tracking-[-0.03em] md:text-[2rem]">
                {s.title}
                {s.badge && (
                  <>
                    {" "}
                    <span className="label-mono ml-1 inline-block bg-lime px-1.5 py-0.5 align-middle font-normal text-ink">
                      {s.badge}
                    </span>
                  </>
                )}
              </h3>
              <p className="mt-4 max-w-[34ch] leading-relaxed text-slate">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
