import Link from "next/link";
import { HeroActions, HeroText } from "./HeroActions";
import { InsideOut } from "./InsideOut";

/** Caminho 1: a mesma página por fora e por dentro. */
export function HeroInsideOut() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative flex min-h-svh flex-col bg-ink">
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pt-28 pb-6 md:px-10 md:pt-30 md:pb-7">
        <h1
          id="hero-title"
          className="display text-[clamp(2.5rem,11.6vw,4.5rem)] text-paper lg:text-[min(6.7vw,6rem)] lg:whitespace-nowrap"
        >
          <span className="line-mask lg:inline-block lg:align-top">
            <span style={{ animationDelay: "80ms" }}>Bonito por fora.</span>
          </span>{" "}
          <span className="line-mask lg:inline-block lg:align-top">
            <span className="serif-accent text-lime" style={{ animationDelay: "180ms" }}>
              Sólido por dentro.
            </span>
          </span>
        </h1>
        <div className="mt-6 flex animate-fade flex-col gap-6 [animation-delay:350ms] md:mt-8 md:flex-row md:items-center md:justify-between md:gap-10">
          <HeroText />
          <HeroActions className="shrink-0" />
        </div>
        <div className="mt-9 animate-fade [animation-delay:450ms] md:mt-auto md:pt-9">
          <InsideOut className="aspect-[390/316] rounded-[4px] md:aspect-[1440/540]" />
          <p className="mt-4 text-[0.9rem] text-mist">
            <Link href="/projetos/barro" className="text-paper underline decoration-white/35 underline-offset-4 hover:decoration-paper">
              Barro
            </Link>
            , projeto conceitual da Caora. Arraste para ver por dentro.
          </p>
        </div>
      </div>
    </section>
  );
}
