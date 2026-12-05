import { publishedProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Projects() {
  const [first, second, ...rest] = publishedProjects;

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="on-paper bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-9">
            <SectionLabel index="03" tone="light">
              Projetos
            </SectionLabel>
            <Reveal>
              <h2 id="projetos-title" className="display mt-8 text-[clamp(2.4rem,6.4vw,6rem)]">
                Projetos que transformam ideias em <span className="serif-accent text-slate">realidade.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal className="md:col-span-3" delay={0.1}>
            <p className="leading-relaxed text-slate">
              Produtos digitais em que a Caora atuou — com a participação de cada equipe indicada em
              cada projeto.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-x-10">
          {first && (
            <Reveal className="md:col-span-7">
              <ProjectCard project={first} index={0} aspect="aspect-[4/3] md:aspect-[5/4]" />
            </Reveal>
          )}
          {second && (
            <Reveal className="md:col-span-5 md:mt-40" delay={0.1}>
              <ProjectCard project={second} index={1} aspect="aspect-[4/5]" />
            </Reveal>
          )}
          {rest.map((p, i) => (
            <Reveal key={p.slug} className={i % 2 === 0 ? "md:col-span-6" : "md:col-span-6 md:mt-24"}>
              <ProjectCard project={p} index={i + 2} />
            </Reveal>
          ))}
        </div>

        {/* Espaço para próximos projetos */}
        <Reveal className="mt-24 md:mt-32">
          <div className="grid gap-8 rounded-[4px] border border-dashed border-ink/30 p-8 md:grid-cols-12 md:items-center md:p-12">
            <div className="md:col-span-8">
              <p className="label-mono text-slate">Próximos projetos</p>
              <p className="mt-4 font-display text-[1.7rem] leading-[1.1] font-semibold tracking-[-0.03em] md:text-[2.4rem]">
                Sistemas de gestão, automações, dashboards, plataformas sob medida.{" "}
                <span className="serif-accent font-normal text-slate">O próximo case pode ser o seu.</span>
              </p>
            </div>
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
