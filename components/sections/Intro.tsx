import { ArrowDown } from "lucide-react";
import { audiences, pillars } from "@/data/solutions";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Os três ofícios que a Caora junta em cada projeto — diagrama de interseção. */
function ConnectGraphic() {
  return (
    <svg viewBox="0 0 400 360" className="h-auto w-full" role="img" aria-labelledby="venn-title">
      <title id="venn-title">Design, código e privacidade se encontram na Caora</title>{" "}
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="150" cy="140" r="105" />
        <circle cx="250" cy="140" r="105" />
        <circle cx="200" cy="228" r="105" strokeDasharray="3 6" />
      </g>
      <rect x="191" y="160" width="18" height="18" className="fill-lime" />
      <rect x="191" y="160" width="18" height="18" fill="none" stroke="currentColor" />
      <g className="font-mono" fontSize="10" letterSpacing="0.5" fill="currentColor">
        <text x="80" y="110">DESIGN</text>{" "}
        <text x="262" y="110">CÓDIGO</text>{" "}
        <text x="200" y="300" textAnchor="middle">PRIVACIDADE</text>
      </g>
    </svg>
  );
}

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="on-paper relative bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <SectionLabel index="01" tone="light">
          Como pensamos
        </SectionLabel>

        <div className="mt-10 grid gap-14 md:mt-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <h2 id="intro-title" className="title-lg">
              Bom gosto e rigor técnico.
              <br />
              <span className="serif-accent text-slate">No mesmo projeto.</span>
            </h2>
          </Reveal>

          <div className="flex flex-col justify-end lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-[1.15rem] leading-relaxed md:text-[1.3rem]">
                O que as pessoas veem precisa dar vontade de usar. O que elas não veem precisa
                funcionar todo dia.
              </p>
              <p className="mt-5 leading-relaxed text-slate">
                A Caora cuida das duas partes no mesmo projeto: a marca, as telas, o código e a
                privacidade de quem usa.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-12 border-t border-ink/15 pt-12 md:mt-28 md:pt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="flex flex-col justify-between gap-12 lg:col-span-4">
            <div>
              <h3 className="title-md">
                Você já disse <span className="serif-accent text-slate">alguma destas?</span>
              </h3>
              <p className="mt-6 max-w-[34ch] leading-relaxed text-slate">
                Construímos para quem se reconhece em uma delas, de qualquer setor, em qualquer lugar do Brasil.
              </p>
            </div>
            <div className="hidden max-w-[300px] lg:block">
              <ConnectGraphic />
            </div>
          </Reveal>
          <ul className="border-t border-ink lg:col-span-7 lg:col-start-6">
            {audiences.map((a, i) => {
              const service = pillars.find((p) => p.id === a.service);
              return (
                <Reveal as="li" key={a.service} delay={i * 0.05} y={16} className="border-b border-ink/20">
                  <a href={`#servico-${a.service}`} className="group block py-7 md:py-9">
                    <span className="block max-w-[24ch] font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 md:text-[2.5rem]">
                      {a.phrase}
                    </span>
                    <span className="mt-4 flex items-center gap-2 text-[1rem] text-slate transition-colors duration-300 group-hover:text-ink">
                      {service?.title}
                      <ArrowDown aria-hidden className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-1" />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
