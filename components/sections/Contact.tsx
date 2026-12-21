import { ArrowUpRight } from "lucide-react";
import { getEmailHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const wa = getWhatsAppHref();
  const mail = getEmailHref();
  const channels = [
    mail && { label: "E-mail", value: siteConfig.contact.email, href: mail, external: false },
  ].filter(Boolean) as { label: string; value: string; href: string; external: boolean }[];

  return (
    <section id="contato" aria-labelledby="contato-title" className="bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionLabel index="07">Contato</SectionLabel>
            <Reveal>
              <h2 id="contato-title" className="display mt-8 text-[clamp(2.2rem,4.6vw,4rem)] text-paper">
                Conte o que você <span className="text-mist">precisa.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[42ch] leading-relaxed text-mist">
                Não precisa chegar com um escopo pronto. Conte o que incomoda no atendimento, no site
                ou no cuidado com os dados. A partir daí, propomos um caminho com prazo e preço.
              </p>
            </Reveal>

            <ol className="mt-12 space-y-5">
              {[
                "Lemos sua mensagem com atenção.",
                "Respondemos para entender melhor o contexto.",
                "Enviamos uma proposta com escopo, prazo e preço fechados.",
              ].map((t, i) => (
                <li key={t} className="flex gap-4 text-paper/85">
                  <span className="label-mono pt-1 text-mist">0{i + 1}</span>{" "}
                  {t}
                </li>
              ))}
            </ol>

            {wa && (
              <ButtonLink href={wa} external variant="ghost" className="mt-12">
                Falar no WhatsApp
              </ButtonLink>
            )}

            {channels.length > 0 && (
              <ul className="mt-12">
                {channels.map((c) => (
                  <li key={c.label} className="border-t border-white/12 last:border-b">
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center justify-between py-5"
                    >
                      <span>
                        <span className="label-mono block text-mist">{c.label}</span>
                        <span className="mt-1 block font-display text-[1.4rem] font-medium tracking-[-0.02em] text-paper">
                          {c.value}
                        </span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-6 text-mist transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div id="formulario" className="scroll-mt-28 lg:col-span-6 lg:col-start-7">
            <div className="relative rounded-[4px] bg-ink-2 p-6 ring-1 ring-white/10 sm:p-10">
              <ContactForm fallbackChannels={Boolean(wa) || channels.length > 0} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
