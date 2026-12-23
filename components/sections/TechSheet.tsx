import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { techSheet } from "@/data/ficha";

/** Ficha técnica: o documento de 1 página que acompanha todo projeto digital. */
export function TechSheet() {
  return (
    <section id="ficha" aria-labelledby="ficha-title" className="on-paper bg-lilac text-ink">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionLabel index="03" tone="ink">
            Ficha técnica
          </SectionLabel>
          <Reveal>
            <h2 id="ficha-title" className="display mt-8 text-[clamp(2.8rem,7vw,6.5rem)]">
              {techSheet.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[40ch] text-[1.15rem] leading-relaxed md:text-[1.3rem]">{techSheet.text}</p>
          </Reveal>
        </div>

        <Reveal className="bg-paper p-6 sm:p-10 lg:col-span-7" delay={0.1}>
          <div className="flex items-center justify-between gap-6 border-b border-ink pb-6">
            <p className="font-display text-[1.7rem] leading-none font-semibold tracking-[-0.035em] md:text-[2.2rem]">
              O que testamos
            </p>
            <span aria-hidden className="size-4 bg-ink-3" />
          </div>
          <dl>
            {techSheet.areas.map((a) => (
              <div key={a.name} className="grid gap-3 border-b border-ink/15 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-display text-[1.25rem] leading-[1.2] font-semibold tracking-[-0.02em]">{a.name}</dt>
                <dd>
                  <ul className="space-y-1.5 leading-relaxed">
                    {a.tests.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-[58ch] text-[0.92rem] leading-relaxed text-slate">{techSheet.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
