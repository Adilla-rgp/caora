import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Política de privacidade do site da Caora.
 * Descreve só o que o site faz de fato: formulário de contato, links para o
 * WhatsApp, hospedagem e medição de visitas sem cookies. Se o site passar a
 * coletar outros dados (newsletter, chat, pixel de anúncio), atualize aqui.
 */

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a Caora trata os dados de quem visita o site e entra em contato.",
  alternates: { canonical: "/privacidade" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-ink/15 py-10 md:grid-cols-12 md:gap-10">
      <h2 className="font-display text-[1.4rem] leading-[1.15] font-semibold tracking-[-0.02em] md:col-span-4">{title}</h2>
      <div className="space-y-4 leading-relaxed text-ink/85 md:col-span-8 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export default function PrivacidadePage() {
  const { legal, contact } = siteConfig;
  const privacyEmail = legal.privacyEmail || contact.email;
  const controller = [legal.controller ? `${legal.controller}, em nome da ${siteConfig.name}` : siteConfig.name, legal.cnpj && `CNPJ ${legal.cnpj}`]
    .filter(Boolean)
    .join(", ");

  return (
    <article className="on-paper bg-paper text-ink">
      <div className="mx-auto max-w-[1100px] px-5 pt-32 pb-24 md:px-10 md:pt-44 md:pb-36">
        <p className="label-mono text-slate">Última revisão: {legal.privacyUpdatedAt}</p>
        <h1 className="display mt-6 text-[clamp(2.6rem,7vw,5.5rem)]">
          Política de <span className="serif-accent text-slate">privacidade.</span>
        </h1>
        <p className="mt-8 max-w-[60ch] text-[1.15rem] leading-relaxed">
          Esta página explica, em linguagem direta, quais dados o site da Caora recebe, para quê, com
          quem eles são compartilhados e como você exerce seus direitos pela Lei Geral de Proteção de
          Dados (Lei 13.709/2018).
        </p>

        <div className="mt-16">
          <Section title="Quem é o responsável">
            <p>
              Quem responde pelos dados tratados neste site é {controller}, em São Luís (MA).
            </p>
          </Section>

          <Section title="Quais dados recebemos">
            <ul>
              <li>
                <strong>Formulário de contato:</strong> nome, e-mail, empresa (opcional), tipo de
                projeto (opcional) e a mensagem que você escrever.
              </li>
              <li>
                <strong>WhatsApp:</strong> se você clicar num botão de WhatsApp, a conversa acontece
                no aplicativo do WhatsApp. Nesse caso recebemos seu número, seu nome de perfil e o que
                você enviar.
              </li>
              <li>
                <strong>Medição de visitas:</strong> contamos páginas vistas e cliques nos botões de
                contato de forma agregada, sem cookies e sem identificar você. Não usamos pixel de
                anúncio nem ferramentas de rastreamento entre sites.
              </li>
              <li>
                <strong>Registros técnicos:</strong> a hospedagem registra dados como endereço IP e
                navegador para manter o site seguro e funcionando.
              </li>
            </ul>
            <p>Não pedimos nem queremos dados de saúde pelo site. Por favor, não envie esse tipo de informação no formulário.</p>
          </Section>

          <Section title="Para que usamos">
            <ul>
              <li>Responder ao seu contato e preparar uma proposta, quando você pedir (execução de procedimentos preliminares a um contrato, art. 7º, V, da LGPD).</li>
              <li>Entender quais páginas são úteis e melhorar o site (legítimo interesse, art. 7º, IX), sempre com dados agregados.</li>
              <li>Manter o site seguro e cumprir obrigações legais (art. 7º, II e IX).</li>
            </ul>
            <p>Não vendemos dados e não enviamos propaganda sem que você peça.</p>
          </Section>

          <Section title="Com quem compartilhamos">
            <p>Só com os serviços necessários para o site funcionar, que tratam os dados em nosso nome:</p>
            <ul>
              <li>Vercel: hospedagem do site e medição de visitas sem cookies.</li>
              <li>Serviço de entrega das mensagens do formulário para a nossa caixa de e-mail.</li>
              <li>Supabase: banco de dados do nosso sistema interno, onde registramos seu contato para responder.</li>
              <li>WhatsApp (Meta), quando você escolhe conversar por lá.</li>
            </ul>
            <p>
              Alguns desses serviços ficam fora do Brasil. A transferência internacional segue o que a
              LGPD permite para esses casos (art. 33).
            </p>
          </Section>

          <Section title="Por quanto tempo guardamos">
            <p>
              Mensagens de contato que não viram projeto são apagadas em até 12 meses. Se viram
              projeto, ficam pelo tempo do contrato e pelo prazo que a lei exigir depois dele.
              Registros técnicos da hospedagem são mantidos pelo prazo do provedor.
            </p>
          </Section>

          <Section title="Seus direitos">
            <p>A qualquer momento você pode pedir para:</p>
            <ul>
              <li>confirmar se tratamos seus dados e ter acesso a eles;</li>
              <li>corrigir dados incompletos ou desatualizados;</li>
              <li>apagar dados que não precisamos mais guardar;</li>
              <li>saber com quem compartilhamos seus dados;</li>
              <li>se opor a um tratamento ou revogar um consentimento.</li>
            </ul>
            <p>
              {privacyEmail ? (
                <>
                  Escreva para{" "}
                  <a href={`mailto:${privacyEmail}`} className="underline underline-offset-4">
                    {privacyEmail}
                  </a>
                  .
                </>
              ) : (
                <>
                  Envie o pedido pelo{" "}
                  <Link href="/#formulario" className="underline underline-offset-4">
                    formulário de contato
                  </Link>
                  .
                </>
              )}{" "}
              Respondemos em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção
              de Dados (ANPD).
            </p>
          </Section>

          <Section title="Segurança">
            <p>
              O site usa conexão criptografada (HTTPS), e o acesso às mensagens recebidas é restrito a
              quem vai respondê-las. Se acontecer um incidente que possa trazer risco a você,
              avisaremos você e a ANPD, como a lei manda.
            </p>
          </Section>

          <Section title="Mudanças nesta política">
            <p>
              Quando o site mudar a forma de tratar dados, esta página será atualizada e a data no
              topo também.
            </p>
          </Section>
        </div>
      </div>
    </article>
  );
}
