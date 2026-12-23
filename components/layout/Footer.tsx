import Link from "next/link";
import { getEmailHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Wordmark } from "@/components/ui/Wordmark";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  const mail = getEmailHref();
  const wa = getWhatsAppHref();
  const social = siteConfig.social.filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-12 border-t border-white/10 pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/#inicio" aria-label="Caora — página inicial">
              <Wordmark className="text-[2rem]" />
            </Link>
            <p className="mt-5 max-w-[38ch] leading-relaxed text-mist">{siteConfig.shortDescription}</p>
          </div>

          <nav aria-label="Rodapé" className="md:col-span-3 md:col-start-7">
            <p className="label-mono text-mist">Navegação</p>
            <ul className="mt-5 space-y-2.5">
              {siteConfig.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-paper/85 transition-colors hover:text-lime">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/saude" className="text-paper/85 transition-colors hover:text-lime">
                  Atendimento para clínicas
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="label-mono text-mist">Contato</p>
            <ul className="mt-5 space-y-2.5">
              {mail && (
                <li>
                  <a href={mail} className="text-paper/85 transition-colors hover:text-lime">
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              <li>
                <Link href="/#formulario" className="text-paper/85 transition-colors hover:text-lime">
                  Formulário de contato
                </Link>
              </li>
              {social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-paper/85 transition-colors hover:text-lime">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            {wa && (
              <ButtonLink href={wa} external className="mt-7">
                Falar no WhatsApp
              </ButtonLink>
            )}
          </div>
        </div>

        <div className="label-mono mt-16 flex flex-col gap-3 border-t border-white/10 py-6 text-mist sm:flex-row sm:justify-between">
          <p>
            © {year} Caora. Todos os direitos reservados.{" "}
            <Link href="/privacidade" className="underline underline-offset-4 transition-colors hover:text-lime">
              Privacidade
            </Link>
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>

      {/* Wordmark monumental, cortada pela borda inferior */}
      <div aria-hidden className="pointer-events-none mx-auto max-w-[1400px] overflow-hidden px-5 md:px-10">
        <p className="display translate-y-[18%] text-[clamp(6rem,27vw,24rem)] leading-[0.8] tracking-[-0.07em] text-paper/[0.06] select-none">
          caora
        </p>
      </div>
    </footer>
  );
}
