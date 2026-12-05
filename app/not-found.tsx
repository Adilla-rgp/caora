import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="bg-grid-dark flex min-h-[80svh] items-center bg-ink">
      <div className="mx-auto w-full max-w-[1400px] px-5 pt-32 pb-20 md:px-10">
        <p className="label-mono text-lime">[ 404 ]</p>
        <h1 className="display mt-6 max-w-[14ch] text-[clamp(2.6rem,7vw,6rem)] text-paper">
          Esta página não <span className="serif-accent text-lime">existe.</span>
        </h1>
        <p className="mt-6 max-w-[40ch] text-mist">O endereço pode ter mudado ou o conteúdo ainda não foi publicado.</p>
        <div className="mt-10">
          <ButtonLink href="/">Voltar ao início</ButtonLink>
        </div>
      </div>
    </section>
  );
}
