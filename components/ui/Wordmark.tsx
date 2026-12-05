type Props = { className?: string };

/** Wordmark tipográfico: "caora" + ponto-sinal em lima. */
export function Wordmark({ className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-baseline font-display text-[1.55rem] leading-none font-semibold tracking-[-0.06em] ${className}`}
    >
      caora
      <span aria-hidden className="ml-[0.08em] inline-block size-[0.22em] translate-y-[-0.02em] bg-lime" />
    </span>
  );
}
