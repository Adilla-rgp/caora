import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

/** Tela de celular em moldura fina. */
export function PhoneScreen({
  image,
  sizes = "(min-width: 768px) 300px, 60vw",
  className = "",
}: {
  image: ProjectImage;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[22px] border-[5px] border-ink bg-ink shadow-[0_24px_60px_-20px_rgb(30_15_51/0.55)] ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className="block h-auto w-full"
      />
    </div>
  );
}

/**
 * Página inteira dentro de uma janela 16:10. Dentro de um elemento `group`,
 * a página rola até o fim enquanto o cursor estiver sobre ele.
 */
export function PageWindow({
  image,
  sizes,
  priority = false,
  className = "",
}: {
  image: ProjectImage;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`[container-type:size] aspect-[16/10] overflow-hidden rounded-[4px] bg-ink shadow-[0_30px_80px_-30px_rgb(30_15_51/0.6)] ring-1 ring-ink/10 ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] motion-safe:group-hover:[transform:translateY(calc(-100%+100cqh))] motion-safe:group-hover:duration-[9s] motion-safe:group-hover:ease-in-out"
      />
    </div>
  );
}
