/** Classes do título, iguais na frase e nas cópias do desenho (as posições precisam bater). */
export const phraseClass =
  "display text-[min(20vw,8rem)] leading-[0.88] md:text-[min(12.9vw,11.7rem)] md:whitespace-nowrap";

export const heroContainer =
  "mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-5 pt-26 pb-8 md:px-10 md:pt-40 md:pb-12";

/** Marca a linha de base do texto, para o desenho técnico medir. */
function Base() {
  return <i aria-hidden data-base className="inline-block size-0" />;
}

/** A frase da Caora. O ponto final é o quadrado lima da marca. */
export function Phrase({ copy = false, accent = "text-ink-3" }: { copy?: boolean; accent?: string }) {
  const still = copy ? { animation: "none" } : undefined;
  return (
    <>
      <span className="line-mask pb-[0.12em]">
        <span data-line="fora" style={still ?? { animationDelay: "80ms" }}>
          {copy && <Base />}
          Bonito <br className="md:hidden" />
          {copy && <Base />}
          por fora.
        </span>
      </span>
      <span className="line-mask -ml-[0.12em] pt-[0.06em] pb-[0.14em] pl-[0.12em]">
        <span data-line="dentro" className={`serif-accent ${accent}`} style={still ?? { animationDelay: "200ms" }}>
          {copy && <Base />}
          Sólido <br className="md:hidden" />
          {copy && <Base />}
          por dentro
          {!copy && <span className="sr-only">.</span>}
          <span
            aria-hidden
            data-dot={copy ? undefined : ""}
            className="ml-[0.05em] inline-block size-[0.15em] bg-lime"
          />
        </span>
      </span>
    </>
  );
}
