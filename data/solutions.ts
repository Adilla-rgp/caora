export type PillarId = "prototipo" | "design" | "sistemas" | "atendimento";

export type Pillar = {
  id: PillarId;
  index: string;
  title: string;
  /** Linha curta exibida na lista de serviços. */
  kicker: string;
  /** Serviço em destaque na lista. */
  featured?: boolean;
  description: string;
  services: string[];
  /** Página que aprofunda o serviço, quando existir. */
  link?: { label: string; href: string };
  /** Cor de identidade do serviço (token CSS definido em globals.css). */
  tone: "lime" | "lilac" | "sand" | "cream";
};

/** As quatro frentes da Caora, para qualquer negócio. */
export const pillars: Pillar[] = [
  {
    id: "prototipo",
    index: "01",
    title: "Do protótipo ao produto",
    kicker: "Para o que você criou com IA",
    featured: true,
    description:
      "Você criou com IA e parou na hora de colocar no ar. A gente deixa pronto para as pessoas usarem.",
    services: [
      "Auditoria do que já existe",
      "Redesenho das telas",
      "Correção de segurança",
      "Publicação com ficha técnica",
    ],
    tone: "lime",
  },
  {
    id: "design",
    index: "02",
    title: "Design, identidade e sites",
    kicker: "Marca, telas e site",
    description: "A marca e o site nascem juntos, e cada página tem uma função clara.",
    services: [
      "Logo e sistema visual",
      "Telas e interfaces",
      "Site e página de campanha",
      "Agendamento online",
    ],
    tone: "lilac",
  },
  {
    id: "sistemas",
    index: "03",
    title: "Sistemas e apps sob medida",
    kicker: "Para a rotina do seu negócio",
    description: "Para quando a planilha não dá mais conta e nenhum programa pronto serve.",
    services: ["Sistemas internos", "Apps para celular", "Painéis e relatórios", "Integrações"],
    tone: "sand",
  },
  {
    id: "atendimento",
    index: "04",
    title: "Atendimento personalizado 24h",
    kicker: "Respostas, agenda e lembretes",
    description:
      "Uma IA responde no WhatsApp com o jeito do seu negócio e chama a equipe quando precisa.",
    services: [
      "Respostas a qualquer hora",
      "Agendamento e remarcação",
      "Lembrete e confirmação",
      "Passagem para uma pessoa",
    ],
    link: { label: "Tem uma clínica? Veja como funciona", href: "/saude" },
    tone: "cream",
  },
];

/** Situações em que a Caora ajuda (seção "Como pensamos"). */
export const audiences = [
  "Quem criou um app com IA e quer publicar",
  "Quem precisa de marca e site",
  "Quem já não cabe na planilha",
  "Quem recebe mais mensagens do que consegue responder",
];
