import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { pillars } from "@/data/solutions";
import { PageWindow, PhoneScreen } from "./ProjectScreens";
import { surfaces } from "./surfaces";

/** Painel da vitrine: o painel inteiro abre o estudo de caso. */
export function ProjectPanel({ project, flip = false }: { project: Project; flip?: boolean }) {
  const service = pillars.find((p) => p.id === project.service);
  const s = surfaces[project.surface];

  return (
    <article className={`group relative isolate overflow-hidden rounded-[4px] ${s.panel}`}>
      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:p-14">
        <div className={`flex flex-col lg:col-span-4 ${flip ? "lg:order-2" : ""}`}>
          <p className={`label-mono ${s.muted}`}>{project.kind}</p>
          <h3 className="display mt-6 text-[clamp(3.4rem,6.4vw,6rem)]">
            <Link href={`/projetos/${project.slug}`} className="after:absolute after:inset-0 after:z-[1]">
              {project.name}
              <span className="sr-only">, ver estudo de caso</span>
            </Link>
          </h3>
          <p className="mt-6 max-w-[38ch] text-[1.1rem] leading-relaxed">{project.summary}</p>

          <div className="mt-10 lg:mt-auto lg:pt-12">
            <p className={`border-t pt-4 text-[0.95rem] ${s.line} ${s.muted}`}>{service?.title}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-[0.98rem] font-medium">
              <span aria-hidden className="inline-flex items-center gap-2">
                Ver estudo de caso
                <ArrowRight className="size-[1.1rem] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5" />
              </span>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative z-10 inline-flex items-center gap-1.5 py-2 underline underline-offset-[6px] transition-[text-decoration-color] duration-300 ${s.link}`}
                >
                  Abrir o site
                  <span className="sr-only"> {project.name} (abre em nova aba)</span>
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className={`relative lg:col-span-8 ${flip ? "pl-[9%]" : "pr-[9%]"} pb-[9%]`}>
          <PageWindow image={project.page} sizes="(min-width: 1024px) 800px, 90vw" />
          <PhoneScreen
            image={project.phones[0]}
            sizes="(min-width: 1024px) 190px, 24vw"
            className={`absolute bottom-0 w-[23%] transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] motion-safe:group-hover:-translate-y-3 max-sm:rounded-[12px] max-sm:border-[3px] ${flip ? "left-0" : "right-0"}`}
          />
        </div>
      </div>
    </article>
  );
}
