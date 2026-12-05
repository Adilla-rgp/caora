export type PillarId = "presenca" | "software" | "automacao" | "consultoria";

export type Pillar = {
  id: PillarId;
  index: string;
  title: string;
  /** Linha curta exibida na lista de pilares. */
  kicker: string;
  description: string;
  services: string[];
  /** Cor de identidade do pilar (token CSS definido em globals.css). */
  tone: "lime" | "sky" | "coral" | "sand";
};

export const pillars: Pillar[] = [
  {
    id: "presenca",
    index: "01",
    title: "Presença Digital",
    kicker: "Sites, portais e interfaces",
    description:
      "Criamos experiências digitais que fortalecem a presença de marcas e organizações no ambiente online.",
    services: [
      "Sites institucionais",
      "Landing pages",
      "Portais",
      "Experiências web",
      "Interfaces e UX/UI",
    ],
    tone: "lime",
  },
  {
    id: "software",
    index: "02",
    title: "Desenvolvimento de Software",
    kicker: "Sistemas, plataformas e apps",
    description:
      "Desenvolvemos ferramentas e plataformas personalizadas para atender necessidades específicas de cada negócio.",
    services: [
      "Sistemas web",
      "Aplicativos mobile",
      "Plataformas digitais",
      "Sistemas de gestão",
      "Portais e áreas restritas",
      "Software sob medida",
    ],
    tone: "sky",
  },
  {
    id: "automacao",
    index: "03",
    title: "Automação e Inteligência",
    kicker: "Dados, integrações e IA",
    description:
      "Conectamos tecnologias e dados para simplificar operações, reduzir tarefas manuais e melhorar processos.",
    services: [
      "Automação de processos",
      "Integrações entre sistemas",
      "Inteligência artificial aplicada",
      "Dashboards",
      "Análise e visualização de dados",
      "Assistentes inteligentes",
    ],
    tone: "coral",
  },
  {
    id: "consultoria",
    index: "04",
    title: "Consultoria e Soluções Estratégicas",
    kicker: "Diagnóstico e planejamento",
    description:
      "Ajudamos organizações a identificar oportunidades e transformar necessidades operacionais em projetos tecnológicos.",
    services: [
      "Diagnóstico de processos",
      "Prototipação de soluções",
      "Modernização de sistemas",
      "Planejamento de projetos digitais",
      "Desenvolvimento de soluções personalizadas",
    ],
    tone: "sand",
  },
];

/** Capacidades exibidas na faixa contínua (marquee). */
export const capabilities = [
  "Sites institucionais",
  "Sistemas web",
  "Aplicativos mobile",
  "Automação de processos",
  "Inteligência artificial",
  "Dashboards",
  "Integrações",
  "Sistemas de gestão",
  "Produtos digitais",
];

export const audiences = [
  "Pequenas e médias empresas",
  "Clínicas e saúde",
  "Instituições de ensino",
  "Empresas de tecnologia",
  "Laboratórios e pesquisa",
  "Organizações em modernização",
];
