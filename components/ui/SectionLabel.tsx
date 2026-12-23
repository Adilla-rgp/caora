type Props = { index: string; children: string; tone?: "dark" | "light" | "ink"; className?: string };

/** Rótulo de seção no formato 02 — Serviços */
export function SectionLabel({ index, children, tone = "dark", className = "" }: Props) {
  const color = { dark: "text-mist", light: "text-slate", ink: "text-ink" }[tone];
  return (
    <p className={`label-mono flex items-center gap-3 ${color} ${className}`}>
      <span className={tone === "dark" ? "text-paper" : "text-ink"}>{index}</span>{" "}
      <span aria-hidden className={`h-px w-8 ${tone === "dark" ? "bg-white/25" : "bg-ink/25"}`} />{" "}
      <span>{children}</span>
    </p>
  );
}
