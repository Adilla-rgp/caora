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
            Um estúdio técnico com <span className="serif-accent text-lime">bom gosto</span>, de São Luís
            para o Brasil.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <Reveal className="space-y-6 text-[1.1rem] leading-relaxed text-paper/85 lg:col-span-6 md:text-[1.22rem]">
            <p>
              A Caora faz poucas coisas e faz direito: sites que trazem cliente, atendimento com IA
              no WhatsApp e LGPD aplicada no dia a dia. Cada projeto passa pelo mesmo cuidado de
              design e de engenharia.
            </p>
            <p className="text-mist">
              Somos pequenos de propósito. Quem conversa com você no diagnóstico é quem desenha,
              escreve o código e acompanha os números depois da entrega.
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
