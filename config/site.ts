import { publishedProjects } from "@/data/projects";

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
  /** URL pública (sem barra no final). Usada em SEO, sitemap e Open Graph. Troque quando o domínio próprio estiver no ar. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://caora.vercel.app",
  locale: "pt_BR",
  title: "Caora — Estúdio brasileiro de design e tecnologia",
  description:
    "Identidades, sites, sistemas, apps e atendimento 24h. Criou com IA? A gente deixa pronto para usar, com ficha técnica do que foi testado.",
  tagline: "Bonito por fora. Sólido por dentro.",
  shortDescription:
    "Estúdio brasileiro de design e tecnologia. Identidades, sites, sistemas, apps e atendimento personalizado 24h.",

  contact: {
    /** E-mail comercial público. Ex.: "contato@caora.com.br" */
    email: "caorastudio@gmail.com",
    whatsapp: {
      /** Número no formato internacional, apenas dígitos. Ex.: "5511999999999" */
      number: "5598983494118",
      /** Mensagem inicial sugerida ao abrir a conversa. */
      message: "Olá! Vim pelo site da Caora e quero um diagnóstico grátis.",
      /** Mensagem usada nos CTAs da página /saude. */
      clinicMessage: "Olá! Tenho uma clínica e quero saber do atendimento 24h.",
    },
  },

  /**
   * Dados do responsável pelo site, usados na política de privacidade.
   * Campos vazios não aparecem. Preencha antes de divulgar o site.
   */
  legal: {
    /** Razão social ou nome do responsável. Ex.: "Caora Tecnologia Ltda." */
    controller: "Ádilla",
    /** CNPJ (ou deixe vazio). Ex.: "00.000.000/0001-00" */
    cnpj: "",
    /** E-mail para pedidos de titulares (LGPD). Vazio = usa contact.email. */
    privacyEmail: "",
    /** Data da última revisão da política (texto livre). */
    privacyUpdatedAt: "26 de dezembro de 2026",
  },

  /** Redes sociais — adicione somente perfis reais. Itens sem URL não são exibidos. */
  social: [
    // { label: "LinkedIn", href: "https://www.linkedin.com/company/..." },
    { label: "Instagram", href: "https://www.instagram.com/caorastudio" },
    // { label: "GitHub", href: "https://github.com/..." },
  ] as { label: string; href: string }[],

  nav: [
    { label: "Serviços", href: "/#solucoes" },
    { label: "Ficha técnica", href: "/#ficha" },
    // O item só aparece enquanto houver projeto publicado na vitrine.
    ...(publishedProjects.length > 0 ? [{ label: "Projetos", href: "/#projetos" }] : []),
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

export type PrimaryContact = {
  href: string;
  external: boolean;
  /** Rótulo do botão: só promete WhatsApp quando o número existe. */
  label: string;
  isWhatsApp: boolean;
};

/**
 * Destino do CTA principal: WhatsApp quando configurado; caso contrário,
 * o formulário de contato (com um rótulo que não menciona WhatsApp).
 */
export function getPrimaryContact(message?: string): PrimaryContact {
  const wa = getWhatsAppHref(message);
  if (wa) return { href: wa, external: true, label: "Falar no WhatsApp", isWhatsApp: true };
  return { href: "/#formulario", external: false, label: "Fale com a Caora", isWhatsApp: false };
}
