import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, publishedProjects, type ProjectMedia } from "@/data/projects";
import { pillars } from "@/data/solutions";
import { ClipPlayer } from "@/components/projects/ClipPlayer";
import { PageWindow, PhoneScreen } from "@/components/projects/ProjectScreens";
import { surfaces } from "@/components/projects/surfaces";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  // Com cacheComponents a lista não pode ficar vazia: "_" cai na página 404.
  return publishedProjects.length > 0 ? publishedProjects.map((p) => ({ slug: p.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projetos/${project.slug}` },
    openGraph: { title: `${project.name} — Caora`, description: project.summary, url: `/projetos/${project.slug}` },
  };
}

function ChapterMedia({ media }: { media: ProjectMedia }) {
  if (media.type === "clip") return <ClipPlayer clip={media.clip} />;
  if (media.type === "image") {
    const { src, alt, width, height } = media.image;
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1400px) 1320px, 100vw"
        className="h-auto w-full rounded-[4px]"
      />
    );
  }
  const pair = media.items.length === 2;
  return (
    <ul className={`grid grid-cols-2 gap-3 md:gap-6 ${pair ? "mx-auto max-w-[680px]" : "lg:grid-cols-4"}`}>
      {media.items.map(({ image, caption }) => (
        <li key={image.src}>
          {pair ? (
            <PhoneScreen image={image} sizes="(min-width: 768px) 330px, 45vw" />
          ) : (
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 320px, 50vw"
              className="h-auto w-full rounded-[4px]"
            />
          )}
          <p className="label-mono mt-4 text-slate">{caption}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = publishedProjects.findIndex((p) => p.slug === project.slug);
  const next = publishedProjects[(idx + 1) % publishedProjects.length];
  const s = surfaces[project.surface];

  const meta = [
    { label: "Serviço", value: pillars.find((p) => p.id === project.service)?.title },
    { label: "Formato", value: project.format },
    { label: "O que a Caora fez", value: project.role },
  ];

  return (
    <article>
      {/* Abertura */}
      <header className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-14 md:px-10 md:pt-44 md:pb-20">
          <Link href="/#projetos" className="label-mono inline-flex items-center gap-2 py-2 text-mist transition-colors hover:text-lime">
            <ArrowLeft aria-hidden className="size-4" /> Todos os projetos
          </Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label-mono text-lime">{project.kind}</p>
              <h1 className="display mt-5 text-[clamp(3.6rem,12vw,10.5rem)] text-paper">{project.name}</h1>
            </div>
            <div className="lg:col-span-5 lg:pb-3">
              <p className="max-w-[44ch] text-[1.15rem] leading-relaxed text-paper/85 md:text-[1.3rem]">{project.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.url && (
                  <ButtonLink href={project.url} external>
                    Abrir o site
                  </ButtonLink>
                )}
                {project.techSheet && (
                  <ButtonLink href={project.techSheet} external variant="ghost">
                    Ficha técnica (PDF)
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* O projeto em cena */}
      <div className={`${project.surface === "ink" ? "bg-ink-2" : s.panel}`}>
        <div className="group relative mx-auto max-w-[1400px] px-5 py-12 md:px-10 md:py-24">
          <PageWindow image={project.page} priority sizes="(min-width: 1400px) 1320px, 100vw" />
        </div>
      </div>

      <div className="on-paper bg-paper text-ink">
        <div className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10 md:pb-36">
          <dl className="grid gap-8 border-b border-ink/15 py-12 sm:grid-cols-3 md:py-16">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="label-mono text-slate">{m.label}</dt>
                <dd className="mt-3 max-w-[34ch] leading-relaxed">{m.value}</dd>
              </div>
            ))}
          </dl>

          {/* Desafio e resposta */}
          <section aria-labelledby="desafio-title" className="grid gap-10 py-16 md:py-28 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="label-mono text-slate">O desafio</p>
              <h2 id="desafio-title" className="title-md mt-6 max-w-[22ch]">
                {project.problem}
              </h2>
            </Reveal>
            <Reveal className="space-y-5 text-[1.1rem] leading-relaxed lg:col-span-5 lg:pt-10" delay={0.1}>
              <p className="text-slate">{project.context}</p>
              <p>{project.solution}</p>
            </Reveal>
          </section>

          {/* Partes do projeto */}
          <div className="space-y-20 md:space-y-32">
            {project.chapters.map((c, i) => (
              <section key={c.title} aria-labelledby={`parte-${i + 1}`}>
                <Reveal className="grid gap-5 border-t border-ink/15 pt-8 md:grid-cols-12 md:gap-10 md:pt-10">
                  <h2 id={`parte-${i + 1}`} className="title-sm md:col-span-7">
                    {c.title}
                  </h2>
                  <p className="max-w-[46ch] text-[1.05rem] leading-relaxed text-slate md:col-span-5">{c.text}</p>
                </Reveal>
                <Reveal className="mt-8 md:mt-12">
                  <ChapterMedia media={c.media} />
                </Reveal>
              </section>
            ))}
          </div>
        </div>

        {/* No celular */}
        <section aria-labelledby="celular-title" className={project.surface === "ink" ? "bg-ink-2 text-paper" : s.panel}>
          <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-32">
            <Reveal>
              <h2 id="celular-title" className="title-md">
                Na palma <span className="serif-accent">da mão.</span>
              </h2>
            </Reveal>
            <ul
              tabIndex={0}
              aria-label="Telas do projeto no celular"
              className="-mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-10 md:mx-auto md:mt-20 md:grid md:max-w-[1040px] md:grid-cols-3 md:gap-10 md:overflow-visible md:px-0 md:pb-20"
            >
              {project.phones.map((image, i) => (
                <li key={image.src} className={`w-[64vw] max-w-[300px] shrink-0 snap-center md:w-auto md:max-w-none ${i === 1 ? "md:translate-y-16" : ""}`}>
                  <PhoneScreen image={image} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-32">
          {/* Identidade */}
          <section aria-labelledby="identidade-title" className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 id="identidade-title" className="title-sm">
                Identidade
              </h2>
              <p className="mt-5 text-slate">Os títulos usam a letra {project.typefaces.titles}. Os textos, a {project.typefaces.text}.</p>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={0.1}>
              <ul className="flex flex-wrap overflow-hidden rounded-[4px] ring-1 ring-ink/15">
                {project.palette.map((c) => (
                  <li key={c.hex} className="min-w-[50%] flex-1 sm:min-w-0">
                    <span aria-hidden className="block h-28 md:h-44" style={{ backgroundColor: c.hex }} />
                    <span className="block px-3 py-4 text-[0.95rem] leading-tight md:px-4">
                      {c.name}
                      <span className="label-mono mt-1.5 block text-slate">{c.hex}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          {/* O que foi testado */}
          <section aria-labelledby="testes-title" className="mt-20 md:mt-32">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="testes-title" className="title-sm">
                O que a ficha técnica mostra
              </h2>
              {project.techSheet && (
                <a
                  href={project.techSheet}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 text-[0.98rem] font-medium underline decoration-ink/30 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-ink"
                >
                  Ler a ficha completa<span className="sr-only"> (PDF, abre em nova aba)</span>
                </a>
              )}
            </Reveal>
            <Reveal className="mt-10">
              <dl className="grid border-t border-ink/15 sm:grid-cols-3">
                {project.facts.map((f) => (
                  <div key={f.label} className="flex flex-col-reverse justify-end gap-3 border-b border-ink/15 py-8 sm:border-b-0 sm:pr-8">
                    <dt className="max-w-[28ch] leading-relaxed text-slate">{f.label}</dt>
                    <dd className="font-display text-[3.2rem] leading-none font-semibold tracking-[-0.045em] md:text-[4.5rem]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </section>

          {project.credits && <p className="mt-14 leading-relaxed text-slate">Créditos: {project.credits}</p>}

          {/* Abrir o site */}
          <Reveal className="mt-16 flex flex-col gap-8 border-t border-ink/15 pt-10 md:mt-24 md:flex-row md:items-end md:justify-between md:pt-14">
            <p className="title-md max-w-[18ch]">
              Agora, <span className="serif-accent text-slate">veja funcionando.</span>
            </p>
            <div className="flex flex-wrap gap-3">
              {project.url && (
                <ButtonLink href={project.url} external variant="ink">
                  Abrir o site
                </ButtonLink>
              )}
              <ButtonLink href="/#formulario" variant="outline-ink">
                Conte sua ideia
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Próximo projeto */}
      {next && next.slug !== project.slug && (
        <Link
          href={`/projetos/${next.slug}`}
          className={`group block overflow-hidden ${surfaces[next.surface].panel}`}
        >
          <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pt-16 md:grid-cols-12 md:items-center md:px-10 md:pt-20">
            <div className="md:col-span-5 md:pb-20">
              <p className={`label-mono ${surfaces[next.surface].muted}`}>Próximo projeto</p>
              <p className="display mt-5 flex items-center gap-5 text-[clamp(3.4rem,7vw,6.5rem)]">
                {next.name}
                <ArrowRight aria-hidden className="size-[0.6em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3" />
              </p>
            </div>
            <div className="h-[44vw] overflow-hidden md:col-span-7 md:h-[24rem]">
              <PageWindow image={next.page} sizes="(min-width: 768px) 760px, 100vw" className="rounded-b-none" />
            </div>
          </div>
        </Link>
      )}
    </article>
  );
}
