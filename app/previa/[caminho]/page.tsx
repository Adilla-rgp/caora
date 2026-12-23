import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroInsideOut } from "@/components/sections/hero/HeroInsideOut";
import { HeroShowcase } from "@/components/sections/hero/HeroShowcase";
import { HeroType } from "@/components/sections/hero/HeroType";
import { HomeSections } from "@/components/sections/HomeSections";

/** TEMPORÁRIO: comparação das aberturas. Sai do projeto depois da escolha. */
export const metadata: Metadata = { title: "Prévia da abertura", robots: { index: false, follow: false } };

const heroes = { "1": HeroInsideOut, "2": HeroType, "3": HeroShowcase };

export function generateStaticParams() {
  return Object.keys(heroes).map((caminho) => ({ caminho }));
}

export default async function PreviaPage({ params }: PageProps<"/previa/[caminho]">) {
  const { caminho } = await params;
  const Hero = heroes[caminho as keyof typeof heroes];
  if (!Hero) notFound();
  return (
    <>
      <Hero />
      <HomeSections />
      <nav aria-label="Comparar aberturas" className="fixed top-3 left-1/2 sm:top-auto sm:bottom-4 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full bg-paper p-1.5 text-[0.9rem] text-ink shadow-[0_12px_40px_-8px_rgb(0_0_0/0.6)] ring-1 ring-ink/15">
        <span className="pr-1 pl-3 max-sm:sr-only">Abertura</span>
        {Object.keys(heroes).map((n) => (
          <a
            key={n}
            href={`/previa/${n}`}
            aria-label={`Abertura ${n}`}
            aria-current={n === caminho ? "page" : undefined}
            className={`inline-flex size-10 items-center justify-center rounded-full font-medium ${n === caminho ? "bg-ink text-paper" : "hover:bg-paper-2"}`}
          >
            {n}
          </a>
        ))}
      </nav>
    </>
  );
}
