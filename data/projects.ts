/**
 * Portfólio da Caora.
 *
 * REGRAS (não remova):
 * - Só publique projetos com autorização de divulgação: `published: true`.
 * - `role` e `credits` devem descrever com precisão a participação da Caora
 *   e da equipe. Nunca apresente um trabalho colaborativo como integralmente
 *   da Caora.
 * - Não inclua métricas, clientes ou resultados que não possam ser comprovados.
 * - `images`: caminhos em /public/projetos/<slug>/... Enquanto estiver vazio,
 *   o site exibe uma composição gráfica abstrata (ProjectCover), que não
 *   simula telas do produto.
 */

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  format: string;
  summary: string;
  context: string;
  problem: string;
  solution: string;
  highlights: string[];
  /** Deixe vazio se ainda não for pertinente divulgar. */
  technologies: string[];
  /** Participação da Caora no projeto. */
  role: string;
  /** Créditos de equipe/instituição. Vazio = bloco de créditos não aparece. */
  credits: string;
  images: ProjectImage[];
  /** Arte temporária usada enquanto não há imagens reais. */
  cover: "orbit" | "cells" | "grid";
  published: boolean;
};

export const projects: Project[] = [
  {
    slug: "cosmo",
    name: "Cosmo",
    category: "Plataforma educacional · IA aplicada",
    format: "Plataforma web",
    summary:
      "Plataforma educacional com recursos de recomendação e personalização da experiência de aprendizagem.",
    context:
      "Ambientes digitais de aprendizagem reúnem estudantes com ritmos, interesses e necessidades diferentes — mas costumam oferecer o mesmo percurso para todos.",
    problem:
      "Como tornar a experiência de aprendizagem mais relevante para cada estudante, ajudando-o a encontrar conteúdos adequados ao seu momento?",
    solution:
      "Desenvolvimento de funcionalidades de recomendação e personalização de conteúdo, aplicando inteligência artificial para adaptar a experiência de aprendizagem a cada perfil.",
    highlights: [
      "Sistemas de recomendação",
      "Personalização de conteúdo",
      "Inteligência artificial aplicada à educação",
      "Funcionalidades para aprendizagem digital",
    ],
    technologies: [],
    // TODO(confirmar): descrever o papel exato da Caora e da equipe.
    role: "Desenvolvimento de funcionalidades de recomendação e personalização.",
    // TODO(confirmar): preencher com os créditos reais da equipe/instituição.
    credits: "",
    images: [],
    cover: "orbit",
    published: true,
  },
  {
    slug: "histoclick",
    name: "Histoclick",
    category: "Aplicativo mobile · Educação em saúde",
    format: "Aplicativo mobile",
    summary:
      "Aplicativo educacional para consulta e estudo de lâminas histopatológicas e estruturas microscópicas.",
    context:
      "O estudo de histopatologia depende de observação: reconhecer estruturas microscópicas exige acesso frequente a lâminas e a referências bem organizadas.",
    problem:
      "Reunir conteúdo científico visual em um formato acessível, que permita consultar e estudar lâminas também fora do laboratório.",
    solution:
      "Um aplicativo mobile que organiza lâminas e estruturas microscópicas em uma experiência de estudo interativa, pensada para consulta rápida e aprendizagem contínua.",
    highlights: [
      "Aplicativo mobile",
      "Organização de conteúdo científico",
      "Experiência de aprendizagem interativa",
      "Desenvolvimento de produto digital",
    ],
    technologies: [],
    // TODO(confirmar): descrever o papel exato da Caora e da equipe.
    role: "Desenvolvimento do produto digital e da experiência do aplicativo.",
    // TODO(confirmar): preencher com os créditos reais da equipe/instituição.
    credits: "",
    images: [],
    cover: "cells",
    published: true,
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string): Project | undefined {
  return publishedProjects.find((p) => p.slug === slug);
}
