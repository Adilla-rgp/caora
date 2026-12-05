/** Validação compartilhada entre o formulário (cliente) e a API (servidor). */

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
  /** Honeypot anti-spam: deve chegar vazio. */
  website?: string;
};

export type ContactErrors = Partial<Record<"name" | "email" | "company" | "message", string>>;

export const LIMITS = { name: 120, email: 160, company: 120, projectType: 60, message: 4000 };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalize(input: Partial<Record<keyof ContactPayload, unknown>>): ContactPayload {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return {
    name: str(input.name),
    email: str(input.email),
    company: str(input.company),
    projectType: str(input.projectType),
    message: str(input.message),
    website: str(input.website),
  };
}

export function validate(p: ContactPayload): ContactErrors {
  const e: ContactErrors = {};
  if (p.name.length < 2) e.name = "Informe seu nome.";
  else if (p.name.length > LIMITS.name) e.name = "Nome muito longo.";

  if (!p.email) e.email = "Informe seu e-mail.";
  else if (!EMAIL_RE.test(p.email) || p.email.length > LIMITS.email) e.email = "Informe um e-mail válido.";

  if (p.company.length > LIMITS.company) e.company = "Nome da empresa muito longo.";

  if (p.message.length < 20) e.message = "Conte um pouco mais sobre o projeto (mínimo de 20 caracteres).";
  else if (p.message.length > LIMITS.message) e.message = `Use no máximo ${LIMITS.message} caracteres.`;

  return e;
}
