import type { Metadata } from "next";
import { Check, Plus } from "lucide-react";
import { getPrimaryContact, siteConfig } from "@/config/site";
import { clinicFaq, clinicProblems, combo, lgpdSteps, reception, showPrices } from "@/data/saude";
import { HeroField } from "@/components/sections/HeroField";
import { WhatsAppDemo } from "@/components/sections/WhatsAppDemo";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const description =
  "Recepção com IA no WhatsApp que responde 24 horas, agenda e lembra consultas, e adequação da clínica à LGPD feita no sistema e na rotina.";

export const metadata: Metadata = {
  title: "Recepção com IA no WhatsApp e LGPD para clínicas",
  description,
  alternates: { canonical: "/saude" },
  openGraph: {
    title: "Caora para clínicas — WhatsApp 24 horas e LGPD em dia",
    description,
    url: "/saude",
  },
};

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
      <section aria-labelledby="saude-title" className="relative isolate overflow-hidden bg-ink">
        <div className="absolute inset-0 -z-10">
          <HeroField />
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_100%,var(--color-ink)_25%,transparent_75%)]" />
        </div>
        <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-20 md:px-10 md:pt-44 md:pb-28">
          <p className="label-mono flex animate-fade items-center gap-2 text-mist [animation-delay:500ms]">
            <span aria-hidden className="size-1.5 bg-lime" />
            Especialidade · Clínicas e consultórios
          </p>
          <h1
            id="saude-title"
            className="display mt-10 max-w-[18ch] text-[clamp(2.2rem,9.5vw,4rem)] text-paper md:text-[clamp(4rem,7.4vw,7rem)]"
          >
            <span className="line-mask">
              <span style={{ animationDelay: "80ms" }}>
                Sua clínica atendendo no WhatsApp{" "}
                <span className="serif-accent text-lime">24 horas,</span>
              </span>
            </span>
            <span className="line-mask">
              <span style={{ animationDelay: "200ms" }}>e em dia com a LGPD.</span>
            </span>
          </h1>
          <div className="mt-12 grid animate-fade gap-8 [animation-delay:650ms] md:grid-cols-12 md:items-end">
            <p className="max-w-[46ch] text-[1.05rem] leading-relaxed text-mist md:col-span-6 md:text-[1.15rem]">
              Uma recepção com IA que responde, agenda e lembra consultas a qualquer hora, e a
              proteção dos dados dos pacientes feita no sistema e na rotina da clínica.
            </p>
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center md:col-span-6 md:justify-end">
              <ButtonLink href={cta.href} external={cta.external}>
                {cta.label}
              </ButtonLink>
              <a
                href="#pacotes"
                className="py-2 text-[0.95rem] font-medium text-paper underline decoration-white/30 underline-offset-[6px] transition-colors duration-300 hover:text-lime hover:decoration-lime"
              >
                Ver os pacotes ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problemas */}
      <section aria-labelledby="problemas-title" className="on-paper bg-paper text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <SectionLabel index="01" tone="light">
            O que trava a clínica
          </SectionLabel>
          <Reveal>
            <h2 id="problemas-title" className="display mt-8 max-w-[18ch] text-[clamp(2.2rem,5.4vw,4.8rem)]">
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
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <SectionLabel index="02">Veja funcionando</SectionLabel>
            <Reveal>
              <h2 id="demo-title" className="display mt-8 text-[clamp(2.2rem,5.4vw,4.8rem)] text-paper">
                21h, quinta-feira. <span className="serif-accent text-lime">Consulta marcada.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[46ch] text-[1.1rem] leading-relaxed text-paper/85">
                A recepção com IA responde na hora, oferece os horários livres, agenda e confirma na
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

      {/* Recepção com IA */}
      <section id="pacotes" aria-labelledby="recepcao-title" className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <SectionLabel index="03">Atendimento</SectionLabel>
              <Reveal>
                <h2 id="recepcao-title" className="display mt-8 text-[clamp(2.2rem,5.4vw,4.8rem)] text-paper">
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

      {/* LGPD */}
      <section aria-labelledby="lgpd-title" className="on-paper bg-paper text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <SectionLabel index="04" tone="light">
                Proteção de dados
              </SectionLabel>
              <Reveal>
                <h2 id="lgpd-title" className="display mt-8 text-[clamp(2.2rem,5.4vw,4.8rem)]">
                  Clínica em Dia com a <span className="serif-accent text-slate">LGPD.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal className="md:col-span-5" delay={0.1}>
              <p className="max-w-[44ch] leading-relaxed text-slate">
                Adequação feita no sistema e na rotina da recepção, não só em documento. Começa por
                um diagnóstico completo, com preço fechado.
              </p>
            </Reveal>
          </div>

          <ol className="mt-14 md:mt-20">
            {lgpdSteps.map((s, i) => (
              <Reveal
                as="li"
                key={s.name}
                delay={i * 0.06}
                className="grid gap-4 border-t border-ink/15 py-8 last:border-b md:grid-cols-12 md:gap-8 md:py-10"
              >
                <span className="label-mono text-slate md:col-span-1">{s.index}</span>
                <div className="md:col-span-4">
                  <h3 className="font-display text-[1.8rem] leading-none font-semibold tracking-[-0.035em] md:text-[2.2rem]">
                    {s.name}
                  </h3>
                  <p className="label-mono mt-3 text-slate">
                    {showPrices && s.price ? `${s.tag} · ${s.price}` : s.price ? `${s.tag} · Sob proposta` : s.tag}
                  </p>
                </div>
                <p className="max-w-[52ch] leading-relaxed md:col-span-7">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Combo */}
      <section aria-labelledby="combo-title" className="relative overflow-hidden bg-ink-2">
        <div aria-hidden className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
        <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 py-24 md:grid-cols-12 md:items-end md:px-10 md:py-32">
          <div className="md:col-span-7">
            <SectionLabel index="05">Combo</SectionLabel>
            <Reveal>
              <h2 id="combo-title" className="display mt-8 text-[clamp(2.2rem,5.4vw,4.8rem)] text-paper">
                {combo.title} <span className="serif-accent text-lime">funcionam melhor.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[48ch] text-[1.1rem] leading-relaxed text-paper/85">{combo.text}</p>
            </Reveal>
          </div>
          <Reveal className="md:col-span-5 md:flex md:justify-end" delay={0.15}>
            <ButtonLink href={cta.href} external={cta.external}>
              {cta.isWhatsApp ? "Pedir proposta no WhatsApp" : "Pedir proposta"}
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-ink">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionLabel index="06">Perguntas</SectionLabel>
            <Reveal>
              <h2 id="faq-title" className="display mt-8 text-[clamp(2.2rem,4.6vw,4rem)] text-paper">
                O que as clínicas <span className="serif-accent text-lime">perguntam.</span>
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
