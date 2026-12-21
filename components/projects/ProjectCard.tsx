import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectMedia } from "./ProjectMedia";

export function ProjectCard({ project, index, aspect = "aspect-[4/3]" }: { project: Project; index: number; aspect?: string }) {
  return (
    <article className="group">
      <Link href={`/projetos/${project.slug}`} className="block" aria-label={`${project.name} — ver detalhes do projeto`}>
        <div className={`relative overflow-hidden rounded-[4px] bg-ink ${aspect}`}>
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
            <ProjectMedia project={project} />
          </div>
          <span className="label-mono absolute top-4 left-4 rounded-full bg-paper/90 px-3 py-1.5 text-ink backdrop-blur">
            {String(index + 1).padStart(2, "0")} · {project.format}
          </span>
          <span
            aria-hidden
            className="absolute right-4 bottom-4 inline-flex size-12 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100"
          >
            <ArrowUpRight className="size-5" />
          </span>
        </div>

        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="label-mono text-slate">{project.category}</p>
            <h3 className="mt-3 font-display text-[2.2rem] leading-none font-semibold tracking-[-0.04em] md:text-[2.8rem]">
              {project.name}
            </h3>
          </div>
        </div>
        <p className="mt-4 max-w-[46ch] leading-relaxed text-slate">{project.summary}</p>
        <ul className="mt-5 flex flex-col gap-1.5">
          {project.highlights.slice(0, 2).map((h) => (
            <li key={h} className="text-[0.9rem] text-slate before:mr-2 before:text-ink/30 before:content-['—']">
              {h}
            </li>
          ))}
        </ul>
        <span className="mt-6 inline-flex items-center gap-2 text-[0.95rem] font-medium underline decoration-ink/25 underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-ink">
          Ver projeto
        </span>
      </Link>
    </article>
  );
}
