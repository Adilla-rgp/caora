import { aboutFacts } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative overflow-hidden bg-ink-2">
      <div aria-hidden className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <SectionLabel index="06">Sobre a Caora</SectionLabel>
        <Reveal>
          <h2 id="sobre-title" className="display mt-8 max-w-[20ch] text-[clamp(2.3rem,5.6vw,5.2rem)] text-paper">
            Uma empresa construída para transformar{" "}
            <span className="serif-accent text-lime">possibilidades</span> em realidade.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <Reveal className="space-y-6 text-[1.1rem] leading-relaxed text-paper/85 lg:col-span-6 md:text-[1.22rem]">
            <p>
              A Caora nasceu da vontade de aproximar tecnologia e necessidades reais. Acreditamos que
              boas soluções não precisam ser complicadas: precisam ser bem pensadas, bem
              desenvolvidas e capazes de gerar valor.
            </p>
            <p className="text-mist">
              Atuamos no desenvolvimento de experiências, sistemas e produtos digitais, combinando
              conhecimento técnico, criatividade e visão de negócio.
            </p>
          </Reveal>

          <dl className="lg:col-span-5 lg:col-start-8">
            {aboutFacts.map((f, i) => (
              <Reveal key={f.label} delay={0.08 * i} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-white/12 py-6 last:border-b">
                <dt className="label-mono pt-1 text-lime">{f.label}</dt>
                <dd className="leading-relaxed text-paper/85">{f.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
