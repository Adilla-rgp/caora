import type { Project } from "@/data/projects";

/** Cores da Caora aplicadas às superfícies da vitrine e dos estudos de caso. */
export const surfaces: Record<
  Project["surface"],
  { panel: string; muted: string; line: string; link: string }
> = {
  sand: {
    panel: "bg-sand text-ink",
    muted: "text-ink/80",
    line: "border-ink/20",
    link: "decoration-ink/30 hover:decoration-ink",
  },
  ink: {
    panel: "bg-ink text-paper [&_:focus-visible]:outline-lime",
    muted: "text-mist",
    line: "border-white/20",
    link: "decoration-white/35 hover:decoration-paper",
  },
  lilac: {
    panel: "bg-lilac text-ink",
    muted: "text-ink/80",
    line: "border-ink/20",
    link: "decoration-ink/30 hover:decoration-ink",
  },
};
