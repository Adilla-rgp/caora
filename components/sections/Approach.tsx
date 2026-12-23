import { principles } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Approach() {
  return (
    <section aria-labelledby="diferencial-title" className="relative bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionLabel index="05">Diferencial</SectionLabel>
              <Reveal>
                <h2 id="diferencial-title" className="display mt-8 text-[clamp(2.3rem,5vw,4.6rem)] text-paper">
                  <span className="text-mist">Não começamos pela tecnologia.</span>{" "}
                  Começamos pelo problema.
                </h2>
              </Reveal>

              {/* Inversão da ordem: o diagrama da ideia */}
              <Reveal delay={0.15} className="mt-12">
                <div role="img" className="label-mono space-y-4 text-mist" aria-label="Em vez de partir da ferramenta para o problema, partimos do problema, entendemos o contexto e chegamos à solução.">
                  <p className="flex flex-wrap items-center gap-3 line-through decoration-coral/80 decoration-[1.5px] opacity-70">
                    <span>Ferramenta</span>{" "}
                    <span aria-hidden>→</span>{" "}
                    <span>Problema</span>{" "}
                  </p>
                  <p className="flex flex-wrap items-center gap-3 text-paper">
                    <span>Problema</span>{" "}
                    <span aria-hidden className="text-lime">→</span>{" "}
                    <span>Contexto</span>{" "}
                    <span aria-hidden className="text-lime">→</span>{" "}
                    <span className="bg-lime px-1.5 py-0.5 text-ink">Solução</span>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <ol className="lg:col-span-6 lg:col-start-7">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.04} className="group border-t border-white/12 py-8 last:border-b md:py-10">
                <div className="grid grid-cols-[3rem_1fr] gap-4 md:grid-cols-[4rem_1fr]">
                  <span className="label-mono pt-2 text-mist transition-colors duration-300 group-hover:text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.03em] text-paper md:text-[1.9rem]">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-[48ch] leading-relaxed text-mist">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
