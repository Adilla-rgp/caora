import { HeroActions, HeroText } from "./HeroActions";

/** Caminho 2: só tipografia, em fundo creme. */
export function HeroType() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="on-paper relative flex min-h-svh flex-col bg-paper text-ink">
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-5 pt-32 pb-8 md:px-10 md:pt-40 md:pb-12">
        <h1 id="hero-title" className="display text-[min(20vw,8rem)] leading-[0.88] md:text-[min(12.9vw,11.7rem)] md:whitespace-nowrap">
          <span className="line-mask pb-[0.12em]">
            <span style={{ animationDelay: "80ms" }}>Bonito <br className="md:hidden" />por fora.</span>
          </span>
          <span className="line-mask pt-[0.06em] pb-[0.14em]">
            <span className="serif-accent text-ink-3" style={{ animationDelay: "200ms" }}>
              Sólido <br className="md:hidden" />por dentro.
            </span>
          </span>
        </h1>
        <div className="mt-14 flex animate-fade flex-col gap-8 border-t border-ink/20 pt-7 [animation-delay:500ms] md:flex-row md:items-center md:justify-between">
          <HeroText tone="light" />
          <HeroActions tone="light" className="shrink-0" />
        </div>
      </div>
    </section>
  );
}
