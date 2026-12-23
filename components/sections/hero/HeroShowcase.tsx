import Link from "next/link";
import { publishedProjects } from "@/data/projects";
import { PhoneScreen } from "@/components/projects/ProjectScreens";
import { HeroActions, HeroText } from "./HeroActions";

const columns: Record<string, { panel: string; offset: string }> = {
  sand: { panel: "bg-sand text-ink", offset: "lg:pt-[7svh]" },
  ink: { panel: "bg-ink-3 text-paper", offset: "lg:pt-[20svh]" },
  lilac: { panel: "bg-lilac text-ink", offset: "lg:pt-[13svh]" },
};

/** Caminho 3: os projetos entram já na abertura, nas cores da vitrine. */
export function HeroShowcase() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative grid min-h-svh grid-rows-[1fr_auto] overflow-hidden lg:grid-rows-1 bg-ink lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col justify-end px-5 pt-32 pb-12 md:px-10 md:pb-14 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
        <h1 id="hero-title" className="display text-[clamp(2.7rem,13vw,5rem)] text-paper lg:text-[min(6.6vw,6.6rem)]">
          <span className="line-mask">
            <span style={{ animationDelay: "80ms" }}>Bonito</span>
          </span>
          <span className="line-mask">
            <span style={{ animationDelay: "140ms" }}>por fora.</span>
          </span>
          <span className="line-mask pb-[0.12em]">
            <span className="serif-accent text-lime" style={{ animationDelay: "220ms" }}>
              Sólido por dentro.
            </span>
          </span>
        </h1>
        <HeroText className="mt-8 animate-fade [animation-delay:400ms]" />
        <HeroActions className="mt-8 animate-fade [animation-delay:500ms]" />
      </div>
      <ul className="grid h-[62vw] animate-fade grid-cols-3 [animation-delay:300ms] lg:mt-24 lg:h-[calc(100svh-6rem)] lg:min-h-[calc(100%-6rem)]">
        {publishedProjects.slice(0, 3).map((p) => (
          <li key={p.slug} className="overflow-hidden">
            <Link href={`/projetos/${p.slug}`} className={`group block h-full px-[10%] pt-8 lg:px-[13%] ${columns[p.surface].panel} ${columns[p.surface].offset}`}>
              <span className="block font-display text-[1.1rem] font-semibold tracking-[-0.03em] md:text-[1.6rem]">
                {p.name}
                <span className="sr-only">, ver estudo de caso</span>
              </span>
              <span className="mt-1 block text-[0.72rem] md:text-[0.9rem]">Projeto conceitual</span>
              <PhoneScreen
                image={p.phones[0]}
                sizes="(min-width: 1024px) 200px, 28vw"
                className="mt-4 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:-translate-y-3 max-md:rounded-[12px] max-md:border-[3px]"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
