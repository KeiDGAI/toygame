import type { Mode } from "@/types/game";

const MODES: { value: Mode; label: string; subtitle: string }[] = [
  { value: "beginner", label: "Beginner", subtitle: "Fixed size" },
  { value: "intermediate", label: "Intermediate", subtitle: "Mixed sizes" },
  { value: "advanced", label: "Advanced", subtitle: "Exploit hints" },
];

interface ModeSelectorProps {
  mode: Mode;
  onChange: (mode: Mode) => void;
}

export function ModeSelector({ mode, onChange }: ModeSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {MODES.map((item) => {
        const active = item.value === mode;

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            className={`rounded-2xl border px-3 py-3 text-left transition ${
              active
                ? "border-accent/45 bg-accent/12 shadow-[0_0_0_1px_rgba(109,224,255,0.18)]"
                : "border-border bg-surface hover:border-accent/20 hover:bg-white/4"
            }`}
          >
            <p className="text-sm font-semibold">{item.label}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted">
              {item.subtitle}
            </p>
          </button>
        );
      })}
    </div>
  );
}
