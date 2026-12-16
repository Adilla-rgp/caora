import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { audiences } from "@/data/solutions";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Os três ofícios que a Caora junta em cada projeto — diagrama de interseção. */
function ConnectGraphic() {
  return (
    <svg viewBox="0 0 400 360" className="h-auto w-full" role="img" aria-labelledby="venn-title">
      <title id="venn-title">Design, código e conformidade se encontram na Caora</title>{" "}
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
        <text x="200" y="300" textAnchor="middle">CONFORMIDADE</text>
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
            <h2 id="intro-title" className="display text-[clamp(2.4rem,6vw,5.4rem)]">
              Bom gosto e rigor técnico.
              <br />
              <span className="serif-accent text-slate">No mesmo projeto.</span>
            </h2>
          </Reveal>

          <div className="flex flex-col justify-end lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="text-[1.15rem] leading-relaxed md:text-[1.3rem]">
                Quem atende pessoas vive de três coisas: ser encontrado, responder rápido e cuidar
                bem dos dados de quem confia no negócio.
              </p>
              <p className="mt-5 leading-relaxed text-slate">
                A Caora junta design, código e conformidade para resolver as três. Um site que
                dá vontade de chamar, um atendimento que não deixa ninguém sem resposta e uma
                operação em dia com a LGPD.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-14 border-t border-ink/15 pt-10 md:mt-28 lg:grid-cols-12">
          <Reveal className="mx-auto w-full max-w-[380px] text-ink lg:col-span-5 lg:mx-0">
            <ConnectGraphic />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label-mono text-slate">Para quem construímos</p>
            <ul className="mt-6">
              {audiences.map((a, i) => {
                const name = (
                  <span
                    className={`font-display font-medium tracking-[-0.025em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 ${
                      a.featured ? "text-[1.7rem] md:text-[2.2rem]" : "text-[1.35rem] md:text-[1.6rem]"
                    }`}
                  >
                    {a.label}
                  </span>
                );
                const meta = (
                  <span className="label-mono flex shrink-0 items-center gap-2 text-slate">
                    {a.featured && <span className="bg-ink px-1.5 py-0.5 text-paper">Especialidade</span>}{" "}
                    {a.href ? (
                      <ArrowUpRight aria-hidden className="size-5 text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    ) : (
                      String(i + 1).padStart(2, "0")
                    )}
                  </span>
                );
                return (
                  <Reveal as="li" key={a.label} delay={i * 0.05} y={16} className="border-b border-ink/15">
                    {a.href ? (
                      <Link href={a.href} className="group flex items-baseline justify-between gap-4 py-4">
                        {name}{" "}
                        {meta}
                      </Link>
                    ) : (
                      <div className="group flex items-baseline justify-between gap-4 py-4">
                        {name}{" "}
                        {meta}
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </ul>
            <p className="mt-6 text-slate">
              E qualquer negócio com um processo que poderia funcionar melhor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
