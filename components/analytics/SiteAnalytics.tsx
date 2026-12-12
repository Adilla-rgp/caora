"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";

/**
 * Medição de visitas (Vercel Web Analytics): sem cookies e sem dados pessoais.
 * Conta páginas vistas e dois eventos de conversão:
 *  - `whatsapp_click`: clique em qualquer link do WhatsApp (com a página de origem);
 *  - `form_submit`: envio do formulário confirmado pela API (ver ContactForm).
 * Fora da Vercel, ou sem a Web Analytics ativada no painel, não envia nada.
 * Eventos personalizados exigem um plano da Vercel que os inclua.
 */
export function SiteAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { page: pathname });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return <Analytics />;
}
