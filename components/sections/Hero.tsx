import { getPrimaryContact } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** Abertura: a frase da Caora ocupa a tela, em fundo creme. */
export function Hero() {
  const cta = getPrimaryContact();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="on-paper relative flex min-h-svh flex-col bg-paper text-ink"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-5 pt-26 pb-8 md:px-10 md:pt-40 md:pb-12">
        <h1
          id="hero-title"
          className="display text-[min(20vw,8rem)] leading-[0.88] md:text-[min(12.9vw,11.7rem)] md:whitespace-nowrap"
        >
          <span className="line-mask pb-[0.12em]">
            <span style={{ animationDelay: "80ms" }}>
              Bonito <br className="md:hidden" />
              por fora.
            </span>
          </span>
          <span className="line-mask -ml-[0.12em] pt-[0.06em] pb-[0.14em] pl-[0.12em]">
            <span className="serif-accent text-ink-3" style={{ animationDelay: "200ms" }}>
              Sólido <br className="md:hidden" />
              por dentro.
            </span>
          </span>
        </h1>

        <div className="mt-10 flex animate-fade flex-col gap-6 border-t border-ink/20 pt-6 md:gap-8 md:pt-7 [animation-delay:500ms] md:flex-row md:items-center md:justify-between">
          <p className="max-w-[42ch] text-[1.1rem] leading-relaxed text-slate md:text-[1.2rem]">
            Criamos identidades, sites, sistemas e apps. E levamos ao ar o que você começou com IA.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-3">
            <ButtonLink href={cta.href} external={cta.external} variant="ink">
              {cta.label}
            </ButtonLink>
            <a
              href="#projetos"
              className="py-2 text-[0.98rem] font-medium underline decoration-ink/30 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-ink"
            >
              Ver projetos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
