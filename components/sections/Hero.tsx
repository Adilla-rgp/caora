import Link from "next/link";
import { getPrimaryContact } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroField } from "./HeroField";

export function Hero() {
  const cta = getPrimaryContact();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink"
    >
      {/* Campo gráfico */}
      <div className="absolute inset-0 -z-10">
        <HeroField />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_100%,var(--color-ink)_20%,transparent_70%)]" />
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pt-28 pb-8 md:px-10 md:pt-36 md:pb-10">
        {/* Linha técnica superior */}
        <div className="label-mono flex animate-fade items-center justify-between text-mist [animation-delay:600ms]">
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-1.5 bg-lime" />
            Estúdio técnico · São Luís
          </span>
          <span className="hidden sm:inline">Sites · IA no WhatsApp · LGPD</span>
        </div>

        {/* Headline */}
        <div className="flex flex-1 flex-col justify-center py-12 md:py-16">
          <h1
            id="hero-title"
            className="display max-w-[16ch] text-[clamp(2.3rem,11.8vw,4.5rem)] md:text-[clamp(4.5rem,9.4vw,9.25rem)] text-paper"
          >
            <span className="line-mask">
              <span style={{ animationDelay: "80ms" }}>Bonito por fora.</span>
            </span>
            <span className="line-mask">
              <span style={{ animationDelay: "180ms" }}>
                <span className="serif-accent text-lime">Sólido</span> por dentro.
              </span>
            </span>
          </h1>
        </div>

        {/* Base do hero */}
        <div className="grid animate-fade gap-8 [animation-delay:700ms] md:grid-cols-12 md:items-end">
          <p className="max-w-[46ch] text-[1.05rem] leading-relaxed text-mist md:col-span-6 md:text-[1.15rem] lg:col-span-5">
            Sites, atendimento com IA no WhatsApp e LGPD para negócios que atendem pessoas.{" "}
            <span className="text-paper">Começando pela saúde.</span>
          </p>
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center md:col-span-6 md:justify-end lg:col-span-7">
            <ButtonLink href={cta.href} external={cta.external}>
              {cta.label}
            </ButtonLink>
            <Link
              href="/saude"
              className="group inline-flex items-center gap-2 py-2 text-[0.95rem] font-medium text-paper underline decoration-white/30 underline-offset-[6px] transition-colors duration-300 hover:text-lime hover:decoration-lime"
            >
              Sou de uma clínica
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <div
          className="label-mono mt-10 hidden animate-fade pr-36 min-[1720px]:pr-0 items-center gap-4 border-t border-white/10 pt-5 text-mist/70 [animation-delay:900ms] md:flex"
        >
          <span>Desafio</span>{" "}
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-white/20 to-lime/60" />{" "}
          <span className="text-lime">Solução</span>
        </div>
      </div>
    </section>
  );
}
