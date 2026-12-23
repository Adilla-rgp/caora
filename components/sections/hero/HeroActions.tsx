import { getPrimaryContact } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** Texto e botões da abertura, iguais em todas as versões. */
export function HeroText({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <p className={`max-w-[42ch] text-[1.1rem] leading-relaxed md:text-[1.2rem] ${tone === "dark" ? "text-paper/85" : "text-slate"} ${className}`}>
      Criamos identidades, sites, sistemas e apps. E levamos ao ar o que você começou com IA.
    </p>
  );
}

export function HeroActions({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const cta = getPrimaryContact();
  return (
    <div className={`flex flex-wrap items-center gap-x-7 gap-y-3 ${className}`}>
      <ButtonLink href={cta.href} external={cta.external} variant={tone === "dark" ? "primary" : "ink"}>
        {cta.label}
      </ButtonLink>
      <a
        href="#projetos"
        className={`py-2 text-[0.98rem] font-medium underline underline-offset-[6px] transition-[text-decoration-color] duration-300 ${
          tone === "dark" ? "text-paper decoration-white/35 hover:decoration-paper" : "text-ink decoration-ink/30 hover:decoration-ink"
        }`}
      >
        Ver projetos
      </a>
    </div>
  );
}
