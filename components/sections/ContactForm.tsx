"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, Check, LoaderCircle, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { projectTypes } from "@/data/content";
import { LIMITS, normalize, validate, type ContactErrors } from "@/lib/contact-schema";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string; retryable: boolean };

const fieldBase =
  "peer w-full border-0 border-b bg-transparent px-0 pt-7 pb-3 text-[1.05rem] text-paper placeholder-transparent transition-colors duration-300 focus:ring-0 focus:outline-none";

function Field({
  id,
  label,
  error,
  optional,
  textarea,
  ...props
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  textarea?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const border = error ? "border-coral" : "border-white/20 focus:border-lime";
  const describedBy = error ? `${id}-error` : undefined;
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          placeholder={label}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`${fieldBase} ${border} min-h-36 resize-y`}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          name={id}
          placeholder={label}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`${fieldBase} ${border}`}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      <label
        htmlFor={id}
        className="label-mono pointer-events-none absolute top-1 left-0 text-mist transition-colors peer-focus:text-lime"
      >
        {label}
        {optional && <span className="ml-2 normal-case opacity-70">(opcional)</span>}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[0.88rem] text-coral">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ fallbackChannels }: { fallbackChannels: boolean }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [projectType, setProjectType] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const payload = normalize({
      name: fd.get("name"),
      email: fd.get("email"),
      company: fd.get("company"),
      message: fd.get("message"),
      website: fd.get("website"),
      projectType,
    });
    const errs = validate(payload);
    setErrors(errs);
    const firstInvalid = Object.keys(errs)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };
      if (res.ok) {
        track("form_submit", { projectType: payload.projectType || "não informado" });
        setStatus({ kind: "success" });
        formRef.current?.reset();
        setProjectType("");
        return;
      }
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus({ kind: "idle" });
        return;
      }
      const notConfigured = data.error === "not_configured";
      setStatus({
        kind: "error",
        retryable: !notConfigured,
        message: notConfigured
          ? "O envio pelo formulário ainda não está disponível."
          : "Não foi possível enviar sua mensagem agora.",
      });
    } catch {
      setStatus({ kind: "error", retryable: true, message: "Falha de conexão. Verifique sua internet e tente novamente." });
    }
  }

  if (status.kind === "success") {
    return (
      <m.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="flex min-h-[420px] flex-col justify-center"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-lime text-ink">
          <Check className="size-6" />
        </span>
        <p className="mt-8 font-display text-[2rem] leading-tight font-semibold tracking-[-0.03em] text-paper">
          Mensagem recebida.
        </p>
        <p className="mt-3 max-w-[40ch] leading-relaxed text-mist">
          Obrigado por compartilhar seu projeto. Vamos ler com atenção e responder pelo e-mail informado.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="label-mono mt-8 self-start text-lime underline underline-offset-4"
        >
          Enviar outra mensagem
        </button>
      </m.div>
    );
  }

  const submitting = status.kind === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={submitting} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="name" label="Nome" autoComplete="name" maxLength={LIMITS.name} required error={errors.name} />
        <Field id="email" label="E-mail" type="email" autoComplete="email" maxLength={LIMITS.email} required error={errors.email} />
      </div>
      <Field id="company" label="Empresa ou organização" autoComplete="organization" maxLength={LIMITS.company} optional error={errors.company} />

      <fieldset>
        <legend className="label-mono text-mist">
          Tipo de projeto <span className="ml-1 normal-case opacity-70">(opcional)</span>
        </legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {projectTypes.map((t) => {
            const checked = projectType === t;
            return (
              <label
                key={t}
                className={`cursor-pointer rounded-full px-4 py-2 text-[0.9rem] ring-1 transition-colors duration-300 ring-inset has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime ${
                  checked ? "bg-lime text-ink ring-lime" : "text-paper/80 ring-white/20 hover:ring-white/50"
                }`}
              >
                <input
                  type="radio"
                  name="projectType"
                  value={t}
                  checked={checked}
                  onChange={() => setProjectType(t)}
                  onClick={() => checked && setProjectType("")}
                  className="sr-only"
                />
                {t}
              </label>
            );
          })}
        </div>
      </fieldset>

      <Field
        id="message"
        label="Sobre o projeto"
        textarea
        maxLength={LIMITS.message}
        required
        error={errors.message}
      />

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <AnimatePresence>
        {status.kind === "error" && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="overflow-hidden"
          >
            <div className="flex gap-3 rounded-[4px] bg-coral/10 p-4 text-[0.95rem] text-paper ring-1 ring-coral/40">
              <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-coral" />
              <p>
                {status.message}{" "}
                {fallbackChannels
                  ? "Se preferir, fale conosco pelos canais diretos desta seção."
                  : status.retryable
                    ? "Tente novamente em alguns instantes."
                    : "Por favor, volte em breve."}
              </p>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.85rem] text-mist">
          Usamos seus dados apenas para responder a este contato.{" "}
          <Link href="/privacidade" className="underline underline-offset-4 transition-colors hover:text-lime">
            Política de privacidade
          </Link>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-lime px-7 py-4 font-medium text-ink transition-colors duration-300 hover:bg-paper disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? (
            <>
              <LoaderCircle aria-hidden className="size-5 animate-spin" />
              Enviando…
            </>
          ) : (
            <>
              Enviar mensagem
              <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
