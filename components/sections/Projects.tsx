import { publishedProjects } from "@/data/projects";
import { ProjectPanel } from "@/components/projects/ProjectPanel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Projects() {
  if (publishedProjects.length === 0) return null;

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="on-paper bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="04" tone="light">
              Vitrine
            </SectionLabel>
            <Reveal>
              <h2 id="projetos-title" className="title-lg mt-8">
                O que a gente faz, <span className="serif-accent text-slate">para ver de perto.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal className="md:col-span-4" delay={0.1}>
            <p className="max-w-[36ch] leading-relaxed text-slate">
              Projetos próprios, criados pela Caora para mostrar como trabalhamos. Quando a marca é
              fictícia, a etiqueta avisa.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:mt-20 md:gap-10">
          {publishedProjects.map((p, i) => (
            <Reveal key={p.slug}>
              <ProjectPanel project={p} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>

        {/* Convite para o próximo projeto */}
        <Reveal className="mt-24 md:mt-32">
          <div className="grid gap-8 border-y border-ink/15 py-10 md:grid-cols-12 md:items-center md:py-14">
            <p className="font-display text-[1.7rem] leading-[1.1] font-semibold tracking-[-0.03em] md:col-span-8 md:text-[2.4rem]">
              Marcas, sites, sistemas, apps.{" "}
              <span className="text-slate">O próximo projeto pode ser o seu.</span>
            </p>
            <div className="md:col-span-4 md:flex md:justify-end">
              <ButtonLink href="/#formulario" variant="ink">
                Conte sua ideia
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
