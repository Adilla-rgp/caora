import { getPrimaryContact } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  const cta = getPrimaryContact();
  return (
    <section aria-labelledby="cta-title" className="on-paper relative overflow-hidden bg-lime text-ink">
      {/* Trilhos: o mesmo vocabulário gráfico do hero, agora organizado */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_55px,var(--color-ink)_55px,var(--color-ink)_56px)]"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-40">
        <p className="label-mono flex items-center gap-3">
          <span aria-hidden className="size-1.5 bg-ink" /> Vamos começar
        </p>
        <Reveal>
          <h2 id="cta-title" className="display mt-8 max-w-[13ch] text-[clamp(3rem,9vw,8.8rem)]">
            Seu próximo projeto pode começar <span className="serif-accent">aqui.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-6" delay={0.1}>
            <p className="max-w-[40ch] text-[1.15rem] leading-relaxed md:text-[1.3rem]">
              Conte como o seu negócio atende hoje. Em uma conversa curta, dizemos o que dá para
              melhorar, em quanto tempo e por quanto.
            </p>
          </Reveal>
          <Reveal className="md:col-span-6 md:flex md:justify-end" delay={0.15}>
            <ButtonLink href={cta.href} external={cta.external} variant="ink" className="px-8 py-5 text-[1.05rem]">
              {cta.label}
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
