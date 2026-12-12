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
  /** Números e fatos verificáveis (ex.: dados da loja de apps). Opcional. */
  facts?: { label: string; value: string }[];
  /** Links públicos do produto (loja, site). Opcional. */
  links?: { label: string; href: string }[];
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
    format: "Aplicativo iPhone",
    summary:
      "Atlas interativo de histopatologia bucal para estudantes de Odontologia, com lâminas reais e 35 patologias organizadas para estudo.",
    context:
      "Na patologia bucal, aprender é reconhecer: o estudante precisa ver muitas lâminas e saber exatamente para qual estrutura está olhando. Fora do laboratório, esse material costuma ficar espalhado em livros, apostilas e fotos soltas.",
    problem:
      "Como levar lâminas reais para o celular de um jeito que ensine, e não só mostre: que aponte cada estrutura, junte clínica e histopatologia e ajude o aluno a voltar ao conteúdo com frequência?",
    solution:
      "Um atlas digital em que o estudante toca em um número ou região da lâmina e vê o nome da estrutura destacada, com zoom. Cada uma das 35 patologias tem abas de Clínica, Histopatologia, Lâminas em pequeno e grande aumento e Curiosidades, com busca, favoritos, histórico e lembretes de estudo.",
    highlights: [
      "Lâminas reais com estruturas marcadas ao toque",
      "Zoom em pequeno e grande aumento",
      "35 patologias em abas de Clínica, Histopatologia, Lâminas e Curiosidades",
      "Busca por nome e navegação por categoria",
      "Favoritos e acesso rápido aos últimos vistos",
      "Lembretes de estudo com curiosidades, duas vezes por semana",
      "Conteúdo com referências bibliográficas no app",
      "Publicado na App Store, gratuito",
    ],
    technologies: [],
    facts: [
      { label: "Conteúdo", value: "35 patologias bucais" },
      { label: "Plataforma", value: "iPhone (iOS 16.4+) e Mac com Apple Silicon" },
      { label: "Preço", value: "Gratuito" },
      { label: "Loja", value: "App Store · Educação" },
    ],
    links: [
      { label: "Ver na App Store", href: "https://apps.apple.com/br/app/histoclick-patologia-bucal/id6837033760" },
      { label: "Site do Histoclick", href: "https://histoclick.com.br" },
    ],
    // TODO(confirmar): descrever o papel exato da Caora e da equipe.
    role: "Desenvolvimento do produto digital e da experiência do aplicativo.",
    // Fonte: página do app na App Store. TODO(confirmar): nomes da equipe de conteúdo.
    credits:
      "Publicado na App Store por Camila Pinheiro Ferreira. Conteúdo científico escrito por cirurgiões-dentistas, estudantes e professores doutores em patologia oral, com referências bibliográficas no aplicativo.",
    images: [],
    cover: "cells",
    published: true,
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string): Project | undefined {
  return publishedProjects.find((p) => p.slug === slug);
}
