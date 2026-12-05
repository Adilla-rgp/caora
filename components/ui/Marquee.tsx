type Props = { items: string[]; className?: string };

/** Faixa contínua de capacidades. Pausa no hover; congelada com reduced-motion. */
export function Marquee({ items, className = "" }: Props) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-6 md:px-9">{item}</span>
          <span aria-hidden className="size-1.5 rotate-45 bg-current opacity-60" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`group overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
