/**
 * Ficha técnica entregue em todo projeto digital (seção da página inicial).
 * Prometa aqui só o que é testado de fato. A ficha não é certificação.
 */
export const techSheet = {
  title: "E a gente mostra.",
  text: "Todo projeto digital sai com uma ficha técnica: uma página com o que foi testado, a meta e o resultado. O que ficar pendente aparece com o motivo e o prazo.",
  note: "A ficha registra o que foi testado naquela data. Não é certificação nem garantia de que não há falhas.",
  areas: [
    {
      name: "Segurança",
      tests: [
        "Um login por pessoa, com duas etapas",
        "Backup que já foi restaurado",
        "Componentes atualizados",
      ],
    },
    {
      name: "Privacidade",
      tests: [
        "Só os campos necessários",
        "Onde cada dado fica e quem abre",
        "Cookies e serviços de terceiros",
      ],
    },
    {
      name: "Acessibilidade",
      tests: [
        "Contraste de pelo menos 4,5:1",
        "Tudo funciona pelo teclado",
        "Leitor de tela até o fim",
      ],
    },
    {
      name: "Velocidade",
      tests: [
        "Conteúdo principal em até 2,5 s no celular",
        "Resposta ao toque em até 200 ms",
        "A página não pula",
      ],
    },
  ],
};
