"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getWhatsAppHref, siteConfig } from "@/config/site";

/**
 * Botão flutuante de WhatsApp (canto inferior direito).
 * Só aparece quando o número está configurado em config/site.ts.
 * Em /saude, abre a conversa com a mensagem própria para clínicas.
 */
export function WhatsAppFloat() {
  const pathname = usePathname();
  const message = pathname === "/saude" ? siteConfig.contact.whatsapp.clinicMessage : undefined;
  const href = getWhatsAppHref(message);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp (abre em nova aba)"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 animate-fade items-center justify-center rounded-full bg-lime text-ink shadow-[0_12px_30px_-10px_rgb(0_0_0/0.6)] ring-1 ring-ink/10 transition-[background-color,transform] duration-300 [animation-delay:1200ms] hover:bg-paper active:scale-95 md:right-6 md:bottom-6 md:size-auto md:gap-2.5 md:px-5 md:py-3.5"
    >
      <MessageCircle aria-hidden className="size-6 md:size-5" />
      <span aria-hidden className="hidden text-[0.9rem] font-medium md:inline">
        WhatsApp
      </span>
    </a>
  );
}
