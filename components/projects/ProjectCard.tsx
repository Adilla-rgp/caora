import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { pillars } from "@/data/solutions";
import { ProjectMedia } from "./ProjectMedia";

export function ProjectCard({ project, sizes }: { project: Project; sizes?: string }) {
  const service = pillars.find((p) => p.id === project.service);

  return (
    <article className="group">
      <Link href={`/projetos/${project.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-ink">
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
            <ProjectMedia project={project} sizes={sizes} />
          </div>
          <span
            aria-hidden
            className="absolute right-4 bottom-4 inline-flex size-12 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100"
          >
            <ArrowUpRight className="size-5" />
          </span>
        </div>

        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="label-mono inline-block bg-ink px-2 py-1 text-paper">{project.kind}</p>
            <h3 className="mt-5 font-display text-[2.2rem] leading-none font-semibold tracking-[-0.04em] md:text-[2.8rem]">
              {project.name}
            </h3>
          </div>
        </div>
        <p className="mt-4 max-w-[46ch] leading-relaxed text-slate">{project.summary}</p>
        <p className="mt-4 text-[0.95rem]">{service?.title}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-[0.95rem] font-medium underline decoration-ink/25 underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-ink">
          Ver projeto
        </span>
      </Link>
    </article>
  );
}
