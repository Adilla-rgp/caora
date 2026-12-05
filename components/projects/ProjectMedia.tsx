import Image from "next/image";
import type { Project } from "@/data/projects";
import { ProjectCover } from "./ProjectCover";

/** Usa a primeira imagem real do projeto; sem imagens, exibe a capa abstrata. */
export function ProjectMedia({
  project,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
}) {
  const img = project.images[0];
  if (img) {
    return (
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }
  return <ProjectCover variant={project.cover} />;
}
