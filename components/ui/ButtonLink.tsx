import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "ink" | "outline-ink";

const base =
  "group relative inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[0.95rem] font-medium tracking-[-0.01em] transition-[background-color,color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-lime text-ink hover:bg-paper",
  ghost: "text-paper ring-1 ring-inset ring-white/20 hover:ring-white/60 hover:bg-white/5",
  ink: "bg-ink text-paper hover:bg-ink-3",
  "outline-ink": "text-ink ring-1 ring-inset ring-ink/25 hover:ring-ink hover:bg-ink/[0.04]",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  icon?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", external, className = "", icon = true }: Props) {
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span
          aria-hidden
          className="relative inline-flex size-5 items-center justify-center overflow-hidden"
        >
          <ArrowUpRight className="size-[1.1rem] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-5 group-hover:-translate-y-5" />
          <ArrowUpRight className="absolute size-[1.1rem] -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </>
  );
  const cls = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {content}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    );
  }
  if (href.startsWith("/#") || href.startsWith("#")) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
