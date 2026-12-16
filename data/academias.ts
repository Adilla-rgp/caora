/** Textos da seção "Academias e estúdios" da página inicial. */
export const gymIntro = {
  eyebrow: "Academias e estúdios",
  text: "Janeiro é o mês com mais matrículas do ano. Quem procura academia pesquisa no Google, compara planos pelo celular e chama no WhatsApp. A Caora deixa sua academia pronta para isso.",
  cta: "Pedir diagnóstico grátis",
};

export const gymCards = [
  {
    title: "Planos e horários no site",
    text: "Quem está comparando encontra preços, modalidades e a grade de aulas sem precisar perguntar.",
  },
  {
    title: "Aparecer no Google com boas avaliações",
    text: "Perfil da academia completo e um jeito simples de pedir avaliação para quem já treina com você.",
  },
  {
    title: "WhatsApp que responde planos e horários sozinho",
    text: "As dúvidas de sempre respondidas na hora, a qualquer hora. Sua equipe entra quando o assunto pede.",
  },
];

/** Conteúdo do mockup (componente GymMockup). Academia, preços e horários fictícios. */
export const gymDemo = {
  name: "Academia Exemplo",
  headline: "Seu treino começa hoje.",
  plans: [
    { name: "Mensal", price: "R$ 129", highlight: false },
    { name: "Anual", price: "R$ 89", highlight: true },
  ],
  days: ["Seg", "Ter", "Qua", "Qui", "Sex"],
  schedule: [
    { time: "6h", classes: ["Cross", "Yoga", "Cross", "Yoga", "Cross"] },
    { time: "12h", classes: ["Força", "Spin", "Força", "Spin", "Força"] },
    { time: "19h", classes: ["Spin", "Cross", "Spin", "Cross", "Yoga"] },
  ],
};
