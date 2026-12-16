type Props = { items: string[]; className?: string };

/** Faixa contínua de capacidades. Pausa no hover; congelada com reduced-motion. */
export function Marquee({ items, className = "" }: Props) {
  const cell = "flex items-center whitespace-nowrap";
  const diamond = <span aria-hidden className="size-1.5 rotate-45 bg-current opacity-60" />;
  return (
    <div className={`group overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <ul className="flex shrink-0 items-center">
          {items.map((item) => (
            <li key={item} className={cell}>
              <span className="px-6 md:px-9">{item}</span>
              {diamond}
            </li>
          ))}
        </ul>
        {/* Continuação visual do loop: texto gerado por CSS, para a lista existir uma só vez no HTML */}
        <div aria-hidden className="flex shrink-0 items-center">
          {items.map((item) => (
            <span key={item} className={cell}>
              <span data-text={item} className="px-6 before:content-[attr(data-text)] md:px-9" />
              {diamond}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
