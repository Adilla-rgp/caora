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
 * - Telas e clipes são gravações reais dos projetos, em /public/projetos/<slug>/.
 *   `pagina.webp` é a página inteira (rola dentro da moldura no cartão).
 * - `facts`: só números que estão na ficha técnica do projeto.
 */

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectClip = {
  /** MP4 sem som, em 16:10. */
  src: string;
  poster: string;
  /** Descreve o que acontece no clipe. */
  alt: string;
};

export type ProjectMedia =
  | { type: "clip"; clip: ProjectClip }
  | { type: "image"; image: ProjectImage }
  /** Imagens em pé, lado a lado, com legenda. */
  | { type: "strip"; items: { image: ProjectImage; caption: string }[] };

export type ProjectChapter = {
  title: string;
  text: string;
  media: ProjectMedia;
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
  /** Superfície do projeto na vitrine e no estudo de caso (cores da Caora). */
  surface: "sand" | "ink" | "lilac";
  /** Página inteira, no computador. */
  page: ProjectImage;
  /** Telas de celular. A primeira também aparece na vitrine. */
  phones: ProjectImage[];
  /** Partes do projeto, na ordem em que aparecem no estudo de caso. */
  chapters: ProjectChapter[];
  /** Identidade própria do projeto. */
  palette: { name: string; hex: string }[];
  /** Nome da letra dos títulos e da letra dos textos. */
  typefaces: { titles: string; text: string };
  /** Números tirados da ficha técnica. */
  facts: { value: string; label: string }[];
  /** O que a Caora fez no projeto. */
  role: string;
  /** Créditos de outras pessoas ou instituições. Vazio = o bloco não aparece. */
  credits: string;
  /** Endereço público, com https://. Vazio = sem botão. */
  url: string;
  /** PDF da ficha técnica em /public. Vazio = sem link. */
  techSheet: string;
  published: boolean;
};

const asset = (slug: string, file: string, width: number, height: number, alt: string): ProjectImage => ({
  src: `/projetos/${slug}/${file}.webp`,
  alt,
  width,
  height,
});

const phone = (slug: string, n: number, alt: string) => asset(slug, `celular-${n}`, 640, 1313, alt);

const clip = (slug: string, file: string, alt: string): ProjectMedia => ({
  type: "clip",
  clip: { src: `/projetos/${slug}/${file}.mp4`, poster: `/projetos/${slug}/${file}.webp`, alt },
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
    surface: "sand",
    page: asset("barro", "pagina", 1280, 5420, "Site da Barro no computador, com o título Feito à mão, sem pressa ao lado de um vaso de barro com duas faixas claras."),
    phones: [
      phone("barro", 1, "Abertura da Barro no celular, com um vaso claro de faixas cor de barro."),
      phone("barro", 2, "Prateleira da Barro no celular, com um vaso e um vaso alto na mesma escala."),
      phone("barro", 4, "Encomenda da Barro no celular, com o desenho da peça acima dos controles."),
    ],
    chapters: [
      {
        title: "A peça nasce na tela",
        text: "A pessoa puxa os pontos do desenho ou usa os controles. Capacidade, prazo e preço de exemplo acompanham cada mudança.",
        media: clip("barro", "moldar", "Um vaso é alargado pelos pontos do desenho, vira uma moringa e recebe esmalte creme e três faixas, enquanto capacidade, prazo e preço mudam."),
      },
      {
        title: "Seis peças, uma só escala",
        text: "Foto solta de produto não mostra tamanho. Na prateleira, um vaso está para o copo como estaria na mesa de casa.",
        media: { type: "image", image: asset("barro", "prateleira", 2200, 733, "Prateleira com seis peças de cerâmica na mesma escala: vaso, vaso alto, moringa, tigela, copo e prato.") },
      },
      {
        title: "O símbolo saiu do torno",
        text: "O vaso com duas faixas é o símbolo da marca. Ele virou peça em 3D na abertura e segue na etiqueta e na encomenda.",
        media: { type: "image", image: asset("barro", "detalhe", 1800, 900, "Detalhe em 3D da superfície de uma peça de barro.") },
      },
    ],
    palette: [
      { name: "Barro", hex: "#b15128" },
      { name: "Areia", hex: "#e6d3a3" },
      { name: "Creme", hex: "#f6f1e9" },
      { name: "Tinta", hex: "#1e0f33" },
    ],
    typefaces: { titles: "Instrument Serif", text: "Geist" },
    facts: [
      { value: "1,2 s", label: "para o conteúdo principal aparecer, em celular simulado" },
      { value: "0", label: "cookies" },
      { value: "8", label: "cenários sem falha no teste automático de acessibilidade" },
    ],
    role: "Identidade, peças em 3D, textos, design e código.",
    credits: "",
    url: "https://barro-seven.vercel.app/",
    techSheet: "/projetos/barro/ficha-tecnica.pdf",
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
    surface: "ink",
    page: asset("varanda", "pagina", 1280, 3468, "Site da Varanda no computador, à noite, com o título A luz fica acesa e uma parede de cobogós iluminada."),
    phones: [
      phone("varanda", 1, "Abertura da Varanda no celular, com os cobogós acesos e o relógio em 21h14."),
      phone("varanda", 2, "Conversa no celular: a paciente pede uma limpeza e recebe três dias com horário."),
      phone("varanda", 3, "Agenda da dentista no celular, com os horários livres acesos."),
    ],
    chapters: [
      {
        title: "Dois lados da mesma conversa",
        text: "De um lado, a paciente marca uma limpeza em três mensagens. Do outro, o horário entra na agenda da dentista. As respostas são programadas, sem IA.",
        media: clip("varanda", "conversa", "A paciente pede uma limpeza, escolhe sexta às 10h30 e o horário aparece marcado na agenda ao lado."),
      },
      {
        title: "A fachada acompanha a hora",
        text: "O relógio da página muda a luz da parede. Quando a clínica fecha, às 18h, os cobogós continuam acesos e o atendimento também.",
        media: clip("varanda", "luz", "O controle de hora vai da manhã até as 21h20, e a parede de cobogós passa da luz do dia para acesa no escuro."),
      },
      {
        title: "Quatro luzes, um só lugar",
        text: "A parede foi modelada em 3D e iluminada quatro vezes. A folha do cobogó também é o símbolo da marca, o botão e o horário livre na agenda.",
        media: {
          type: "strip",
          items: [
            { image: asset("varanda", "manha", 720, 1200, "Parede de cobogós com luz da manhã."), caption: "Manhã" },
            { image: asset("varanda", "tarde", 720, 1200, "A mesma parede com luz da tarde."), caption: "Tarde" },
            { image: asset("varanda", "crepusculo", 720, 1200, "A mesma parede ao anoitecer, com os cobogós acesos."), caption: "Anoitecer" },
            { image: asset("varanda", "noite", 720, 1200, "A mesma parede à noite, com os cobogós acesos."), caption: "Noite" },
          ],
        },
      },
    ],
    palette: [
      { name: "Noite", hex: "#1c1d4a" },
      { name: "Azul", hex: "#1b3a8c" },
      { name: "Caju", hex: "#f0ab95" },
      { name: "Luz", hex: "#ffc562" },
      { name: "Cal", hex: "#fbf3e4" },
    ],
    typefaces: { titles: "Funnel Display", text: "Figtree" },
    facts: [
      { value: "14 mil", label: "mensagens aleatórias de teste, sem erro na agenda" },
      { value: "1,2 s", label: "para o conteúdo principal aparecer, em celular simulado" },
      { value: "10", label: "cenários sem falha no teste automático de acessibilidade" },
    ],
    role: "Identidade, fachada em 3D, textos, design e código.",
    credits: "",
    url: "https://varanda.vercel.app/",
    techSheet: "/projetos/varanda/ficha-tecnica.pdf",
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
    surface: "lilac",
    page: asset("soneca", "pagina", 1280, 4519, "Página do Soneca no computador, com o título Funcionava. E estava aberto e as duas versões do app em celulares."),
    phones: [
      phone("soneca", 2, "Tela inicial da versão refeita, com a próxima estadia do pet em destaque."),
      phone("soneca", 1, "Tela de entrada da versão refeita, com o título Pode viajar. Aqui se dorme bem."),
      phone("soneca", 4, "Reserva na versão refeita, com datas escolhidas e o total de três noites."),
    ],
    chapters: [
      {
        title: "O mesmo pedido, duas respostas",
        text: "Os testes da auditoria viraram botões. Na primeira versão, trocar um número abre a reserva de outra pessoa. Na refeita, não.",
        media: clip("soneca", "dois-testes", "O número da reserva é trocado: a primeira versão mostra dados fictícios de outra cliente e a refeita recusa. Depois, um preço falso é aceito pela primeira e ignorado pela segunda."),
      },
      {
        title: "De protótipo a produto",
        text: "A primeira versão abria no celular com letra miúda e sem identidade. O app ganhou nome, marca e telas feitas para o dedo.",
        media: {
          type: "strip",
          items: [
            { image: asset("soneca", "antes", 640, 1313, "Primeira versão do app no celular, com letras muito pequenas sobre fundo roxo."), caption: "Antes" },
            { image: phone("soneca", 1, "Versão refeita, com título, campos e botão grandes."), caption: "Depois" },
          ],
        },
      },
      {
        title: "A lista completa, sem esconder",
        text: "Aqui estão quatro das doze falhas. No site, cada uma aparece com o resultado antes e depois. A página também mostra o que ainda falta para receber clientes de verdade.",
        media: { type: "image", image: asset("soneca", "auditoria", 1920, 1253, "Quatro das doze falhas que a auditoria encontrou, com o resultado de cada teste antes e depois.") },
      },
    ],
    palette: [
      { name: "Céu", hex: "#bfe0f7" },
      { name: "Noite", hex: "#0f2a3a" },
      { name: "Gema", hex: "#ffd23f" },
      { name: "Branco", hex: "#ffffff" },
    ],
    typefaces: { titles: "Gabarito", text: "Geist" },
    facts: [
      { value: "12", label: "falhas testadas de novo na versão refeita, e nenhuma se repetiu" },
      { value: "0", label: "falhas no teste automático de acessibilidade nas telas do app" },
      { value: "0,9 s", label: "para a página do estudo aparecer, em celular simulado" },
    ],
    role: "As duas versões do app, auditoria, redesenho, correções e testes.",
    credits: "",
    url: "https://soneca-eight.vercel.app/",
    techSheet: "/projetos/soneca/ficha-tecnica.pdf",
    published: true,
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string): Project | undefined {
  return publishedProjects.find((p) => p.slug === slug);
}
