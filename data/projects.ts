import type { PillarId } from "@/data/solutions";

/**
 * Vitrine da Caora.
 *
 * REGRAS (não remova):
 * - Todo projeto traz a etiqueta `kind`. Projeto próprio ou conceitual nunca
 *   aparece como trabalho de cliente.
 * - Só publique trabalho de cliente com autorização de divulgação.
 * - Não inclua métricas, clientes ou resultados que não possam ser comprovados.
 * - `url`: endereço público do projeto. Enquanto estiver vazio, o botão
 *   "Abrir o projeto" não aparece.
 * - `images`: telas reais, em /public/projetos/<slug>/. A primeira é a capa.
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
  /** Etiqueta sempre visível no cartão e na página do projeto. */
  kind: "Projeto próprio" | "Projeto conceitual, marca fictícia";
  /** Serviço que o projeto mostra. */
  service: PillarId;
  format: string;
  /** Texto do cartão. */
  summary: string;
  context: string;
  problem: string;
  solution: string;
  highlights: string[];
  /** O que a Caora fez no projeto. */
  role: string;
  /** Créditos de outras pessoas ou instituições. Vazio = o bloco não aparece. */
  credits: string;
  /** Endereço público, com https://. Vazio = sem botão. */
  url: string;
  /** PDF da ficha técnica em /public. Vazio = sem link. */
  techSheet: string;
  images: ProjectImage[];
  published: boolean;
};

const shot = (slug: string, n: number, alt: string): ProjectImage => ({
  src: `/projetos/${slug}/${n}.webp`,
  alt,
  width: 1600,
  height: 1000,
});

export const projects: Project[] = [
  {
    slug: "barro",
    name: "Barro",
    kind: "Projeto conceitual, marca fictícia",
    service: "design",
    format: "Identidade e site",
    summary:
      "Ateliê de cerâmica. O visitante molda a própria peça na tela e vê medidas, prazo e preço de exemplo.",
    context: "Um ateliê fictício de cerâmica de torno, em que cada peça é feita por encomenda.",
    problem:
      "Como mostrar, em uma tela, o tamanho de uma peça e o tempo que ela leva para ficar pronta?",
    solution:
      "A marca e o site foram criados juntos. O vaso do símbolo virou peça em 3D, a prateleira mostra todas na mesma escala e, na encomenda, a pessoa puxa os pontos do desenho até chegar à forma que quer.",
    highlights: [
      "Seis peças em 3D, na mesma escala",
      "Encomenda moldada na tela",
      "Medidas e prazo que acompanham o desenho",
      "Uso completo pelo teclado",
    ],
    role: "Identidade, peças em 3D, textos, design e código.",
    credits: "",
    url: "https://barro-seven.vercel.app/",
    techSheet: "/projetos/barro/ficha-tecnica.pdf",
    images: [
      shot("barro", 1, "Abertura do site da Barro, com o título Feito à mão, sem pressa ao lado de um vaso de barro com duas faixas claras."),
      shot("barro", 2, "Prateleira com seis peças de cerâmica na mesma escala: vaso, vaso alto, moringa, tigela, copo e prato."),
      shot("barro", 3, "Tela de encomenda com o desenho de um vaso, controles de altura, boca e bojo, e o resumo com capacidade, prazo e preço de exemplo."),
    ],
    published: true,
  },
  {
    slug: "varanda",
    name: "Varanda",
    kind: "Projeto conceitual, marca fictícia",
    service: "atendimento",
    format: "Identidade, site e atendimento",
    summary:
      "Clínica de odontologia. Um atendimento 24h de demonstração que marca consultas e mostra o que chega à recepção.",
    context: "Uma clínica fictícia de odontologia que fecha às 18h, mas continua recebendo mensagens.",
    problem: "Como mostrar o que o paciente vive de um lado da conversa e o que a equipe recebe do outro?",
    solution:
      "O visitante escreve como paciente, marca um horário e vê a agenda e os recados da recepção mudarem. Na fachada, a luz acompanha a hora do dia. As respostas da demonstração são programadas, sem IA.",
    highlights: [
      "Conversa que marca e remarca",
      "Agenda e recados da equipe ao lado",
      "Dúvida de saúde vai para uma pessoa",
      "Nenhum dado sai do navegador",
    ],
    role: "Identidade, fachada em 3D, textos, design e código.",
    credits: "",
    url: "https://varanda.vercel.app/",
    techSheet: "/projetos/varanda/ficha-tecnica.pdf",
    images: [
      shot("varanda", 1, "Abertura do site da Varanda à noite, com o título A luz fica acesa, uma parede de cobogós iluminada e o relógio em 21h14."),
      shot("varanda", 2, "Conversa de demonstração em que uma paciente pede uma limpeza, ao lado da agenda da dentista."),
    ],
    published: true,
  },
  {
    slug: "soneca",
    name: "Soneca",
    kind: "Projeto conceitual, marca fictícia",
    service: "prototipo",
    format: "Auditoria e app refeito",
    summary:
      "App de hotel para pets, antes e depois. As falhas da primeira versão e como ficaram na versão refeita.",
    context: "Um app fictício de hotel para pets que já aceitava reservas, mas mostrava os dados de qualquer cliente.",
    problem: "O que muda entre um app que funciona na tela de quem criou e um app pronto para outras pessoas?",
    solution:
      "Montamos as duas versões para este estudo e colocamos na primeira doze falhas comuns em protótipos. Depois refizemos o app e repetimos os mesmos testes. Quatro deles podem ser feitos na própria página. No ar está uma demonstração, que roda no navegador.",
    highlights: [
      "Doze falhas testadas antes e depois",
      "Telas redesenhadas para o celular",
      "Cada cliente só vê as próprias reservas",
      "Lista do que ainda falta fazer",
    ],
    role: "As duas versões do app, auditoria, redesenho, correções e testes.",
    credits: "",
    url: "https://soneca-eight.vercel.app/",
    techSheet: "/projetos/soneca/ficha-tecnica.pdf",
    images: [
      shot("soneca", 1, "Página do Soneca com o título Funcionava. E estava aberto, e dois celulares com a primeira versão e a versão refeita do app."),
      shot("soneca", 2, "Testes repetidos nas duas versões: a primeira mostra a reserva de outra pessoa, a refeita não mostra."),
      shot("soneca", 3, "Lista com o que a auditoria encontrou, com o resultado de cada teste antes e depois."),
    ],
    published: true,
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string): Project | undefined {
  return publishedProjects.find((p) => p.slug === slug);
}
