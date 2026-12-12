import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, publishedProjects } from "@/data/projects";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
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

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-ink/15 py-10 md:grid-cols-12 md:gap-10 md:py-14">
      <h2 className="label-mono text-slate md:col-span-3">{label}</h2>
      <div className="md:col-span-8 md:col-start-5">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = publishedProjects.findIndex((p) => p.slug === project.slug);
  const next = publishedProjects[(idx + 1) % publishedProjects.length];

  const meta = [
    { label: "Categoria", value: project.category },
    { label: "Formato", value: project.format },
    { label: "Participação da Caora", value: project.role },
  ];

  return (
    <article>
      {/* Cabeçalho do projeto */}
      <header className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-14 md:px-10 md:pt-44 md:pb-20">
          <Link href="/#projetos" className="label-mono inline-flex items-center gap-2 text-mist transition-colors hover:text-lime">
            <ArrowLeft aria-hidden className="size-4" /> Todos os projetos
          </Link>
          <p className="label-mono mt-10 text-lime">{project.category}</p>
          <h1 className="display mt-4 text-[clamp(3.4rem,12vw,11rem)] text-paper">{project.name}</h1>
          <p className="mt-8 max-w-[44ch] text-[1.15rem] leading-relaxed text-paper/80 md:text-[1.35rem]">{project.summary}</p>
          {project.links && project.links.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-medium text-paper ring-1 ring-white/25 transition-colors duration-300 hover:bg-lime hover:text-ink hover:ring-lime"
                  >
                    {l.label}
                    <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="relative aspect-[16/10] overflow-hidden rounded-t-[4px] md:aspect-[21/9]">
            <ProjectMedia project={project} priority sizes="100vw" />
          </div>
        </div>
      </header>

      <div className="on-paper bg-paper text-ink">
        <div className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10 md:pb-36">
          <dl className="grid gap-8 py-12 sm:grid-cols-3 md:py-16">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="label-mono text-slate">{m.label}</dt>
                <dd className="mt-3 leading-relaxed">{m.value}</dd>
              </div>
            ))}
          </dl>

          {project.facts && project.facts.length > 0 && (
            <dl className="grid gap-px overflow-hidden rounded-[4px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 lg:grid-cols-4">
              {project.facts.map((f) => (
                <div key={f.label} className="bg-paper p-6 md:p-8">
                  <dt className="label-mono text-slate">{f.label}</dt>
                  <dd className="mt-3 font-display text-[1.35rem] leading-[1.15] font-semibold tracking-[-0.02em]">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <Block label="Contexto">
            <p className="font-display text-[1.5rem] leading-[1.25] font-medium tracking-[-0.02em] md:text-[2rem]">{project.context}</p>
          </Block>
          <Block label="Problema">
            <p className="text-[1.15rem] leading-relaxed md:text-[1.3rem]">{project.problem}</p>
          </Block>
          <Block label="Solução desenvolvida">
            <p className="text-[1.15rem] leading-relaxed md:text-[1.3rem]">{project.solution}</p>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 border-b border-ink/15 py-3">
                  <span aria-hidden className="size-1.5 shrink-0 bg-ink" />
                  {h}
                </li>
              ))}
            </ul>
          </Block>
          {project.technologies.length > 0 && (
            <Block label="Tecnologias">
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <li key={t} className="label-mono rounded-full px-3 py-1.5 ring-1 ring-ink/20">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {project.images.length > 1 && (
            <Block label="Imagens">
              <div className="grid gap-6">
                {project.images.slice(1).map((img) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 768px) 66vw, 100vw"
                    className="h-auto w-full rounded-[4px]"
                  />
                ))}
              </div>
            </Block>
          )}
          {project.credits && (
            <Block label="Créditos">
              <p className="leading-relaxed text-slate">{project.credits}</p>
            </Block>
          )}

          {/* Próximo projeto + CTA */}
          <div className="mt-10 grid gap-10 border-t border-ink/15 pt-14 md:grid-cols-2">
            {next && next.slug !== project.slug ? (
              <Link href={`/projetos/${next.slug}`} className="group block">
                <p className="label-mono text-slate">Próximo projeto</p>
                <p className="mt-4 font-display text-[2.6rem] leading-none font-semibold tracking-[-0.04em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 md:text-[3.6rem]">
                  {next.name} →
                </p>
              </Link>
            ) : (
              <div />
            )}
            <div className="md:justify-self-end md:self-end">
              <p className="label-mono text-slate">Tem um projeto parecido?</p>
              <div className="mt-4">
                <ButtonLink href="/#formulario" variant="ink">
                  Vamos conversar
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
