export type PillarId = "sites" | "whatsapp" | "lgpd";

export type Pillar = {
  id: PillarId;
  index: string;
  title: string;
  /** Linha curta exibida na lista de serviços. */
  kicker: string;
  description: string;
  services: string[];
  /** Cor de identidade do serviço (token CSS definido em globals.css). */
  tone: "lime" | "lilac" | "sand";
};

/** Os três serviços da Caora, para qualquer negócio que atende pessoas. */
export const pillars: Pillar[] = [
  {
    id: "sites",
    index: "01",
    title: "Sites que trazem cliente",
    kicker: "Site, landing page, agendamento online",
    description:
      "Sites rápidos, bonitos e fáceis de encontrar, feitos para transformar visita em contato: uma mensagem no WhatsApp, um pedido de orçamento ou um horário marcado.",
    services: [
      "Site institucional",
      "Landing page para campanhas",
      "Agendamento online",
      "SEO técnico e velocidade",
      "Botão de WhatsApp e formulários",
      "Hospedagem, domínio e manutenção",
    ],
    tone: "lime",
  },
  {
    id: "whatsapp",
    index: "02",
    title: "Atendimento com IA no WhatsApp",
    kicker: "Recepção, agenda e lembretes",
    description:
      "Uma recepção que responde na hora, a qualquer horário: tira dúvidas, agenda, confirma e lembra consultas, e passa a conversa para uma pessoa quando precisa.",
    services: [
      "Respostas 24 horas",
      "Agendamento e remarcação",
      "Lembretes e confirmações",
      "Passagem para atendimento humano",
      "Integração com agenda e sistemas",
      "Automações de rotina",
    ],
    tone: "lilac",
  },
  {
    id: "lgpd",
    index: "03",
    title: "LGPD na prática",
    kicker: "Diagnóstico, adequação, manutenção",
    description:
      "Proteção de dados feita no sistema e na operação, não só no papel: descobrimos onde estão os dados, corrigimos o que expõe e mantemos tudo em dia.",
    services: [
      "Diagnóstico completo de dados e riscos",
      "Política de privacidade e avisos",
      "Controle de acesso nos sistemas",
      "Registro de consentimentos",
      "Treinamento da equipe",
      "Revisão e manutenção mensal",
    ],
    tone: "sand",
  },
];

/** Capacidades exibidas na faixa contínua (marquee). */
export const capabilities = [
  "Sites",
  "Landing pages",
  "Agendamento online",
  "Recepção com IA no WhatsApp",
  "Lembretes de consulta",
  "Automações",
  "Integrações",
  "Diagnóstico LGPD completo",
  "Proteção de dados",
];

/** Projetos fora do cardápio principal, feitos só sob consulta. */
export const onRequest = "Apps, sistemas sob medida e dashboards";

export type Audience = {
  label: string;
  /** Página dedicada à especialidade, quando existir. */
  href?: string;
  featured?: boolean;
};

export const audiences: Audience[] = [
  { label: "Clínicas e consultórios", href: "/saude", featured: true },
  { label: "Escolas e cursos" },
  { label: "Pequenos negócios de serviço" },
];
