import { NextResponse } from "next/server";
import { normalize, validate, type ContactPayload } from "@/lib/contact-schema";

/**
 * Recebe o formulário de contato e encaminha para UM dos destinos abaixo,
 * conforme as variáveis de ambiente configuradas (ver .env.example):
 *
 *  1. Resend (e-mail):  RESEND_API_KEY + CONTACT_TO_EMAIL [+ CONTACT_FROM_EMAIL]
 *  2. Webhook genérico: CONTACT_WEBHOOK_URL (Make, Zapier, n8n, Slack, Formspree…)
 *
 * Sem nenhuma configuração, responde 503 `not_configured` — o site NUNCA
 * exibe sucesso sem que a mensagem tenha sido de fato entregue.
 */

function summary(p: ContactPayload) {
  return [
    `Nome: ${p.name}`,
    `E-mail: ${p.email}`,
    `Empresa: ${p.company || "—"}`,
    `Tipo de projeto: ${p.projectType || "—"}`,
    "",
    "Mensagem:",
    p.message,
  ].join("\n");
}

async function sendWithResend(p: ContactPayload, apiKey: string, to: string) {
  const from = process.env.CONTACT_FROM_EMAIL || "Site Caora <onboarding@resend.dev>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: p.email,
      subject: `Novo contato pelo site — ${p.name}${p.company ? ` (${p.company})` : ""}`,
      text: summary(p),
    }),
  });
  if (!res.ok) throw new Error(`Resend respondeu ${res.status}`);
}

async function sendWithWebhook(p: ContactPayload, url: string) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: "site-caora",
      name: p.name,
      email: p.email,
      company: p.company,
      projectType: p.projectType,
      message: p.message,
      text: summary(p),
      submittedAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error(`Webhook respondeu ${res.status}`);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const payload = normalize((body ?? {}) as Record<string, unknown>);

  // Honeypot preenchido: provável bot. Descarta sem entregar.
  if (payload.website) {
    return NextResponse.json({ error: "rejected" }, { status: 400 });
  }

  const errors = validate(payload);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "validation", errors }, { status: 422 });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  try {
    if (resendKey && to) {
      await sendWithResend(payload, resendKey, to);
    } else if (webhook) {
      await sendWithWebhook(payload, webhook);
    } else {
      return NextResponse.json({ error: "not_configured" }, { status: 503 });
    }
  } catch (err) {
    console.error("[contato] falha ao encaminhar mensagem:", err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
