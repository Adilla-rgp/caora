/**
 * Oferta da Caora para clínicas e consultórios (página /saude).
 *
 * PREÇOS: os valores abaixo são hipóteses ainda não validadas com clientes.
 * Para tirar todos os preços do site, mude `showPrices` para false — os
 * blocos passam a mostrar "sob proposta".
 */

export const showPrices = true;

export const clinicProblems = [
  {
    title: "Paciente sem resposta fora do horário",
    text: "A mensagem chega às 21h, ninguém responde, e o paciente marca com quem respondeu primeiro.",
  },
  {
    title: "Faltas sem lembrete",
    text: "Horário vazio que poderia ter sido de outro paciente, porque ninguém teve tempo de confirmar a consulta na véspera.",
  },
  {
    title: "Dados de paciente espalhados",
    text: "Fichas em planilha, exames no WhatsApp pessoal da recepção, senhas compartilhadas. Dado de saúde é dado sensível pela LGPD.",
  },
];

export type Tier = {
  name: string;
  /** Linha curta sobre para quem é o nível. */
  fit: string;
  features: string[];
  highlight?: boolean;
};

export const reception = {
  title: "Recepção com IA no WhatsApp",
  description:
    "Uma recepção que responde na hora, tira dúvidas, agenda e lembra consultas, e chama a sua equipe quando o assunto pede uma pessoa.",
  price: { setup: "R$ 2.900", monthly: "R$ 490/mês" },
  guarantee:
    "A mensalidade só começa a contar depois de 10 agendamentos feitos pela IA. Se ela não agendar, você não paga a mensalidade.",
  tiers: [
    {
      name: "Essencial",
      fit: "Consultório com uma agenda",
      features: [
        "Respostas 24 horas às dúvidas frequentes: horários, endereço, convênios, preparo",
        "Agendamento pelo WhatsApp",
        "Passagem para a recepção quando necessário",
      ],
    },
    {
      name: "Profissional",
      fit: "Clínica com mais de um profissional",
      features: [
        "Tudo do Essencial",
        "Lembrete e confirmação de consulta na véspera",
        "Remarcação e cancelamento pelo próprio paciente",
        "Várias agendas e profissionais",
      ],
      highlight: true,
    },
    {
      name: "Completo",
      fit: "Clínica que quer tudo conectado",
      features: [
        "Tudo do Profissional",
        "Integração com o sistema da clínica, quando ele permitir",
        "Pesquisa de satisfação depois da consulta",
        "Relatório mensal de agendamentos e faltas",
      ],
    },
  ] satisfies Tier[],
};

export const lgpdSteps = [
  {
    index: "01",
    name: "Diagnóstico completo",
    tag: "Porta de entrada",
    price: "R$ 990",
    text: "Vai além do diagnóstico grátis de 1 página: mapeamos onde estão os dados dos pacientes, quem acessa e o que expõe a clínica. Você recebe um relatório com os riscos e o que corrigir primeiro.",
  },
  {
    index: "02",
    name: "Adequação",
    tag: "Sob proposta",
    price: null,
    text: "Corrigimos no sistema e na rotina: acessos, senhas, consentimentos, aviso de privacidade, onde guardar exames e como a recepção usa o WhatsApp.",
  },
  {
    index: "03",
    name: "Manutenção mensal",
    tag: "Sob proposta",
    price: null,
    text: "Revisão periódica, atualização de documentos, novos funcionários treinados e apoio quando um paciente pedir os próprios dados.",
  },
];

export const combo = {
  title: "As duas juntas",
  text: "A recepção com IA já nasce adequada à LGPD: o que o paciente conta no WhatsApp é tratado como dado de saúde desde o primeiro dia. Uma proposta só, uma implantação só.",
};

export const clinicFaq = [
  {
    q: "Os dados dos pacientes ficam em sigilo?",
    a: "Sim. Dado de saúde é dado sensível pela LGPD e é tratado assim: acesso restrito à equipe da clínica, só o necessário para o atendimento, e um contrato que define o que a Caora pode e não pode fazer com essas informações.",
  },
  {
    q: "O que a IA não faz?",
    a: "Não dá diagnóstico, não orienta tratamento, não interpreta exames e não fala de valores que a clínica não autorizou. Fora do roteiro combinado ou em qualquer caso sensível, ela passa a conversa para uma pessoa da equipe.",
  },
  {
    q: "Quanto tempo leva para implantar?",
    a: "O prazo fica fechado na proposta, por escrito, antes de começar. Ele depende principalmente de quantas agendas a clínica tem e se haverá integração com outro sistema.",
  },
  {
    q: "Como funciona a garantia dos 10 agendamentos?",
    a: "Depois da implantação, a mensalidade só começa a ser cobrada quando a IA tiver feito 10 agendamentos reais. Até lá, você não paga a mensalidade.",
  },
  {
    q: "Vocês substituem um advogado na LGPD?",
    a: "Não. Cuidamos da parte técnica e operacional: sistemas, acessos, rotina e documentos de privacidade. Se a clínica tiver um advogado, trabalhamos junto com ele.",
  },
];

/**
 * Conversa da demonstração animada (componente WhatsAppDemo).
 * Fictícia: mostra o que a recepção com IA faz e o que ela não faz.
 */
export type DemoStep =
  | { from: "patient" | "ai"; text: string; time: string }
  | { from: "divider"; text: string };

export const demoChat: DemoStep[] = [
  { from: "divider", text: "Quinta · 21:14" },
  { from: "patient", text: "Oi! Vocês atendem sábado? Queria marcar uma limpeza", time: "21:14" },
  {
    from: "ai",
    text: "Olá! Aqui é a recepção da Clínica Exemplo. Atendemos sábado das 8h às 12h. Para limpeza, tenho estes horários:\n\nSábado · 9h ou 10h30\nSegunda · 8h",
    time: "21:14",
  },
  { from: "patient", text: "Sábado 10h30", time: "21:15" },
  {
    from: "ai",
    text: "Pronto, Maria: limpeza no sábado às 10h30 com a Dra. Ana. Na sexta eu te mando um lembrete para confirmar.",
    time: "21:15",
  },
  { from: "divider", text: "Sexta · 18:00" },
  {
    from: "ai",
    text: "Oi, Maria! Sua limpeza é amanhã às 10h30. Responda 1 para confirmar ou 2 para remarcar.",
    time: "18:00",
  },
  { from: "patient", text: "1", time: "18:07" },
  { from: "patient", text: "Ah, meu dente dói quando tomo gelado. É grave?", time: "18:08" },
  {
    from: "ai",
    text: "Confirmado! Sobre a dor: quem pode avaliar é a dentista, e eu não dou orientação clínica por aqui. Já passei sua mensagem para a equipe, que te responde em seguida.",
    time: "18:08",
  },
  { from: "divider", text: "Conversa passada para a equipe" },
];
