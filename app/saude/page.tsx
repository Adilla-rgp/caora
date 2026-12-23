import type { Metadata, Viewport } from "next";
import { Check, Plus } from "lucide-react";
import { getPrimaryContact, siteConfig } from "@/config/site";
import { clinicFaq, clinicProblems, clinicPrivacy, reception, showPrices } from "@/data/saude";
import { WhatsAppDemo } from "@/components/sections/WhatsAppDemo";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const description =
  "Atendimento no WhatsApp que responde 24 horas, agenda e lembra consultas, com os dados dos pacientes bem cuidados desde o projeto.";

export const metadata: Metadata = {
  title: "Atendimento personalizado 24h para clínicas",
  description,
  alternates: { canonical: "/saude" },
  openGraph: {
    title: "Caora para clínicas — Atendimento personalizado 24h",
    description,
    url: "/saude",
  },
};

/** A barra do navegador no celular acompanha a abertura creme. */
export const viewport: Viewport = { themeColor: "#f6f1e9" };

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: clinicFaq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function SaudePage() {
  const cta = getPrimaryContact(siteConfig.contact.whatsapp.clinicMessage);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section
        aria-labelledby="saude-title"
        className="on-paper relative flex min-h-svh flex-col bg-paper text-ink"
      >
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-5 pt-26 pb-8 md:px-10 md:pt-40 md:pb-12">
          <h1
            id="saude-title"
            className="display text-[min(12.6vw,5.5rem)] leading-[0.92] md:text-[min(7.9vw,7.2rem)] md:whitespace-nowrap"
          >
            <span className="line-mask -ml-[0.12em] pb-[0.18em] pl-[0.12em]">
              <span style={{ animationDelay: "80ms" }}>
                Sua clínica <br className="md:hidden" />
                respondendo <br />
                24 horas, <br className="md:hidden" />
                <span className="serif-accent text-ink-3">
                  com os dados <br />
                  dos pacientes <br className="md:hidden" />
                  bem cuidados.
                </span>
              </span>
            </span>
          </h1>

          <div className="mt-10 flex animate-fade flex-col gap-6 border-t border-ink/20 pt-6 [animation-delay:500ms] md:flex-row md:items-center md:justify-between md:gap-8 md:pt-7">
            <p className="max-w-[46ch] text-[1.1rem] leading-relaxed text-pretty text-slate md:text-[1.2rem]">
              Uma IA que responde no WhatsApp, agenda e lembra consultas a qualquer hora, e chama a
              equipe quando o assunto pede uma pessoa.
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-3">
              <ButtonLink href={cta.href} external={cta.external} variant="ink">
                {cta.label}
              </ButtonLink>
              <a
                href="#pacotes"
                className="py-2 text-[0.98rem] font-medium underline decoration-ink/30 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-ink"
              >
                Ver os pacotes
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problemas */}
      <section aria-labelledby="problemas-title" className="on-paper bg-paper text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
          <SectionLabel index="01" tone="light">
            O que trava a clínica
          </SectionLabel>
          <Reveal>
            <h2 id="problemas-title" className="title-md mt-8 max-w-[18ch]">
              Três problemas que custam <span className="serif-accent text-slate">pacientes.</span>
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
            {clinicProblems.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="border-t border-ink pt-6">
                <span className="label-mono text-slate">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-[1.6rem] leading-[1.1] font-semibold tracking-[-0.03em] md:text-[1.9rem]">
                  {p.title}
                </h3>
                <p className="mt-4 max-w-[38ch] leading-relaxed text-slate">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Demonstração */}
      <section aria-labelledby="demo-title" className="relative overflow-hidden bg-ink-2">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <SectionLabel index="02">Veja funcionando</SectionLabel>
            <Reveal>
              <h2 id="demo-title" className="title-md mt-8 text-paper">
                21h, quinta-feira. <span className="serif-accent text-mist">Consulta marcada.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[46ch] text-[1.1rem] leading-relaxed text-paper/85">
                O atendimento responde na hora, oferece os horários livres, agenda e confirma na
                véspera. Quando a pergunta é clínica, ela não opina: passa a conversa para a sua equipe.
              </p>
            </Reveal>
            <ul className="mt-10 space-y-3">
              {[
                "Responde fora do horário, com as informações da sua clínica",
                "Agenda nos horários livres e confirma na véspera",
                "Não dá diagnóstico nem orientação de tratamento",
                "Passa para uma pessoa quando o assunto pede",
              ].map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-paper/90">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-lime" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <WhatsAppDemo />
          </div>
        </div>
      </section>

      {/* Atendimento 24h */}
      <section id="pacotes" aria-labelledby="recepcao-title" className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <SectionLabel index="03">Atendimento</SectionLabel>
              <Reveal>
                <h2 id="recepcao-title" className="title-md mt-8 text-paper">
                  {reception.title}
                </h2>
              </Reveal>
            </div>
            <Reveal className="md:col-span-5" delay={0.1}>
              <p className="max-w-[44ch] leading-relaxed text-mist">{reception.description}</p>
              <p className="label-mono mt-6 text-lime">
                {showPrices
                  ? `A partir de ${reception.price.setup} de implantação + ${reception.price.monthly}`
                  : "Valores sob proposta"}
              </p>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-3">
            {reception.tiers.map((t, i) => (
              <Reveal
                as="li"
                key={t.name}
                delay={i * 0.06}
                className={`flex flex-col rounded-[4px] p-7 ring-1 md:p-9 ${
                  t.highlight ? "bg-ink-2 ring-lime/60" : "ring-white/12"
                }`}
              >
                <p className="label-mono text-mist">
                  Nível {String(i + 1).padStart(2, "0")}{" "}
                  {t.highlight && <span className="ml-3 bg-lime px-1.5 py-0.5 text-ink">Recomendado</span>}
                </p>
                <h3 className="mt-5 font-display text-[2rem] leading-none font-semibold tracking-[-0.035em] text-paper">
                  {t.name}
                </h3>
                <p className="mt-3 text-mist">{t.fit}</p>
                <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-3 leading-relaxed text-paper/90">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-lime" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-8">
            <div className="grid gap-4 rounded-[4px] bg-lime p-7 text-ink md:grid-cols-12 md:items-center md:p-9">
              <p className="label-mono md:col-span-3">Garantia</p>
              <p className="font-display text-[1.35rem] leading-[1.2] font-semibold tracking-[-0.02em] md:col-span-9 md:text-[1.6rem]">
                {reception.guarantee}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Privacidade */}
      <section aria-labelledby="privacidade-title" className="on-paper bg-paper text-ink">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-24 md:grid-cols-12 md:items-end md:px-10 md:py-36">
          <div className="md:col-span-7">
            <SectionLabel index="04" tone="light">
              Dados dos pacientes
            </SectionLabel>
            <Reveal>
              <h2 id="privacidade-title" className="title-md mt-8">
                Privacidade desde <span className="serif-accent text-slate">o projeto.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal className="md:col-span-5" delay={0.1}>
            <p className="max-w-[48ch] text-[1.1rem] leading-relaxed">{clinicPrivacy}</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-ink">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionLabel index="05">Perguntas</SectionLabel>
            <Reveal>
              <h2 id="faq-title" className="title-md mt-8 text-paper">
                O que as clínicas <span className="serif-accent text-mist">perguntam.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {clinicFaq.map((f) => (
              <details key={f.q} className="group border-t border-white/12 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[1.25rem] leading-[1.2] font-medium tracking-[-0.02em] text-paper md:text-[1.45rem] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus aria-hidden className="size-5 shrink-0 text-mist transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="max-w-[60ch] pb-7 leading-relaxed text-mist">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        eyebrow="Para clínicas"
        title={
          <>
            Nenhum paciente sem <span className="serif-accent">resposta.</span>
          </>
        }
        text="Conte como a recepção da sua clínica funciona hoje. Respondemos com o nível certo, o prazo e o preço."
        message={siteConfig.contact.whatsapp.clinicMessage}
      />
    </>
  );
}
