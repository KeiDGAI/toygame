interface MetricCardProps {
  label: string;
  value: string;
  tone?: "default" | "accent" | "good" | "warn";
}

export function MetricCard({
  label,
  value,
  tone = "default",
}: MetricCardProps) {
  const toneClass =
    tone === "accent"
      ? "border-accent/30 bg-accent/8 text-accent"
      : tone === "good"
        ? "border-good/30 bg-good/8 text-good"
        : tone === "warn"
          ? "border-warn/30 bg-warn/8 text-warn"
          : "border-border bg-surface text-foreground";

  return (
    <div className={`rounded-2xl border px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.15)] ${toneClass}`}>
      <p className="text-[11px] uppercase tracking-[0.24em] text-muted">{label}</p>
      <p className="mt-2 font-mono text-2xl font-semibold">{value}</p>
    </div>
  );
}
