type Props = { index: string; children: string; tone?: "dark" | "light"; className?: string };

/** Rótulo de seção no formato [ 02 ] — Soluções */
export function SectionLabel({ index, children, tone = "dark", className = "" }: Props) {
  const color = tone === "dark" ? "text-mist" : "text-slate";
  return (
    <p className={`label-mono flex items-center gap-3 ${color} ${className}`}>
      <span className={tone === "dark" ? "text-lime" : "text-ink"}>[ {index} ]</span>{" "}
      <span aria-hidden className={`h-px w-8 ${tone === "dark" ? "bg-white/25" : "bg-ink/25"}`} />{" "}
      <span>{children}</span>
    </p>
  );
}
