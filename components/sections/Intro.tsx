import { audiences } from "@/data/solutions";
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
            <h2 id="intro-title" className="display text-[clamp(2.4rem,6vw,5.4rem)]">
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

        <div className="mt-20 grid gap-14 border-t border-ink/15 pt-10 md:mt-28 lg:grid-cols-12">
          <Reveal className="mx-auto w-full max-w-[380px] text-ink lg:col-span-5 lg:mx-0">
            <ConnectGraphic />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label-mono text-slate">Para quem construímos</p>
            <ul className="mt-6">
              {audiences.map((a, i) => (
                <Reveal
                  as="li"
                  key={a}
                  delay={i * 0.05}
                  y={16}
                  className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-4"
                >
                  <span className="font-display text-[1.35rem] leading-[1.2] font-medium tracking-[-0.025em] md:text-[1.6rem]">
                    {a}
                  </span>
                  <span className="label-mono shrink-0 text-slate">{String(i + 1).padStart(2, "0")}</span>
                </Reveal>
              ))}
            </ul>
            <p className="mt-6 text-slate">
              De qualquer setor, em qualquer lugar do Brasil.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
