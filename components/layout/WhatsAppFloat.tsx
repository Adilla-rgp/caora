"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppHref } from "@/config/site";

/**
 * Botão flutuante de WhatsApp, só no celular (no desktop o header já tem o atalho).
 * Aparece depois que a pessoa passa do primeiro bloco da página, para não
 * competir com o botão principal do hero.
 * Só existe quando o número está configurado em config/site.ts.
 */
export function WhatsAppFloat() {
  const href = getWhatsAppHref();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp (abre em nova aba)"
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 items-center justify-center rounded-full bg-lime text-ink shadow-[0_12px_30px_-12px_rgb(0_0_0/0.55)] transition-[opacity,translate] duration-500 ease-[var(--ease-out-expo)] active:scale-95 sm:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MessageCircle aria-hidden className="size-6" />
    </a>
  );
}
