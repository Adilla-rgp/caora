/**
 * Configuração central da Caora.
 *
 * Todos os dados institucionais e de contato ficam aqui. Campos vazios ("")
 * são tratados como "não configurado": os componentes escondem o canal
 * correspondente ou usam o formulário como alternativa — nenhum botão fica
 * apontando para um destino inexistente.
 */

export const siteConfig = {
  name: "Caora",
  /** URL pública definitiva (sem barra no final). Usada em SEO, sitemap e Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://caora.com.br",
  locale: "pt_BR",
  title: "Caora — Soluções digitais e tecnologia",
  description:
    "A Caora desenvolve sites, sistemas web, aplicativos, automações e soluções com inteligência artificial para transformar desafios de negócio em produtos digitais que funcionam.",
  tagline: "Tecnologia com propósito. Soluções pensadas para funcionar, crescer e gerar valor.",
  shortDescription:
    "Empresa de tecnologia e soluções digitais. Transformamos desafios de negócio em experiências, sistemas e produtos digitais.",

  contact: {
    /** E-mail comercial público. Ex.: "contato@caora.com.br" */
    email: "",
    whatsapp: {
      /** Número no formato internacional, apenas dígitos. Ex.: "5511999999999" */
      number: "",
      /** Mensagem inicial sugerida ao abrir a conversa. */
      message: "Olá, Caora! Gostaria de conversar sobre um projeto.",
    },
  },

  /** Redes sociais — adicione somente perfis reais. Itens sem URL não são exibidos. */
  social: [
    // { label: "LinkedIn", href: "https://www.linkedin.com/company/..." },
    // { label: "Instagram", href: "https://www.instagram.com/..." },
    // { label: "GitHub", href: "https://github.com/..." },
  ] as { label: string; href: string }[],

  nav: [
    { label: "Início", href: "/#inicio" },
    { label: "Soluções", href: "/#solucoes" },
    { label: "Projetos", href: "/#projetos" },
    { label: "Sobre", href: "/#sobre" },
    { label: "Contato", href: "/#contato" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

/** Link de WhatsApp pronto para uso, ou null se o número não foi configurado. */
export function getWhatsAppHref(message?: string): string | null {
  const digits = siteConfig.contact.whatsapp.number.replace(/\D/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(message ?? siteConfig.contact.whatsapp.message);
  return `https://wa.me/${digits}?text=${text}`;
}

export function getEmailHref(): string | null {
  const email = siteConfig.contact.email.trim();
  return email ? `mailto:${email}` : null;
}

/**
 * Destino do CTA principal: WhatsApp quando configurado; caso contrário,
 * o formulário de contato.
 */
export function getPrimaryContactHref(): { href: string; external: boolean } {
  const wa = getWhatsAppHref();
  if (wa) return { href: wa, external: true };
  return { href: "/#formulario", external: false };
}
