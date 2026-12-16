import { gymCards, gymIntro } from "@/data/academias";
import { getPrimaryContact } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { GymMockup } from "./GymMockup";

export function Gyms() {
  const cta = getPrimaryContact();

  return (
    <section id="academias" aria-labelledby="academias-title" className="relative overflow-hidden bg-ink-2">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <p className="label-mono flex items-center gap-2 text-mist">
              <span aria-hidden className="size-1.5 bg-lime" />
              {gymIntro.eyebrow}
            </p>
            <Reveal>
              <h2 id="academias-title" className="display mt-8 text-[clamp(2.2rem,5.4vw,4.8rem)] text-paper">
                Sites para academias, CrossFit <span className="serif-accent whitespace-nowrap text-lime">e estúdios</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[46ch] text-[1.1rem] leading-relaxed text-paper/85">{gymIntro.text}</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10">
              <ButtonLink href={cta.href} external={cta.external}>
                {gymIntro.cta}
              </ButtonLink>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <GymMockup />
          </div>
        </div>

        <ul className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-3">
          {gymCards.map((c, i) => (
            <Reveal
              as="li"
              key={c.title}
              delay={i * 0.06}
              className="rounded-[4px] bg-ink p-7 ring-1 ring-white/12 md:p-9"
            >
              <p className="label-mono text-lime">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 font-display text-[1.6rem] leading-[1.1] font-semibold tracking-[-0.03em] text-paper md:text-[1.9rem]">
                {c.title}
              </h3>
              <p className="mt-4 leading-relaxed text-mist">{c.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
