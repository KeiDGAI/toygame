import { formatPercent, formatSignedPercent } from "@/lib/theory";
import type { EvaluationResult, Mode, RoundState } from "@/types/game";

interface ResultPanelProps {
  mode: Mode;
  round: RoundState;
  result: EvaluationResult;
  onNext: () => void;
}

function gradeLabel(grade: EvaluationResult["grade"]) {
  switch (grade) {
    case "correct":
      return "Correct";
    case "under-defense":
      return "Under-defense";
    case "over-defense":
      return "Over-defense";
    case "line-mistake":
      return "Line mistake";
  }
}

export function ResultPanel({
  mode,
  round,
  result,
  onNext,
}: ResultPanelProps) {
  const gradeTone =
    result.grade === "correct"
      ? "text-good"
      : result.grade === "line-mistake"
        ? "text-warn"
        : "text-bad";

  return (
    <section className="rounded-[28px] border border-border bg-surface-strong p-4 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
            Evaluation
          </p>
          <h2 className={`mt-2 text-2xl font-semibold ${gradeTone}`}>
            {gradeLabel(result.grade)}
          </h2>
          <p className="mt-2 text-sm text-foreground/88">{result.feedback}</p>
        </div>
        <button
          type="button"
          onClick={onNext}
          className="rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/16"
        >
          Next
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-border bg-background/20 p-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">MDF</p>
          <p className="mt-2 font-mono text-xl">{formatPercent(round.mdf)}</p>
        </div>
        <div className="rounded-2xl border border-border bg-background/20 p-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Your defense</p>
          <p className="mt-2 font-mono text-xl">
            {result.selectedCount}/10
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-background/20 p-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Gap</p>
          <p className="mt-2 font-mono text-xl">
            {formatSignedPercent(result.defenseRateGap)}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-background/20 p-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Bluff ratio</p>
          <p className="mt-2 font-mono text-xl">{formatPercent(round.bluffRatio)}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        <div className="rounded-2xl border border-border bg-background/20 p-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
            Optimal defense line
          </p>
          <p className="mt-2 text-sm text-foreground/88">
            上位{round.targetDefenseCount}本までを連続でCall。理論ラインは{" "}
            <span className="font-mono text-accent">
              {result.idealCalledRanks.join(", ")}
            </span>
            。
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-border bg-background/20 p-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">EV score</p>
            <p className={`mt-2 font-mono text-xl ${result.evScore === 0 ? "text-good" : "text-bad"}`}>
              {result.evScore > 0 ? `+${result.evScore}` : `${result.evScore}`}
            </p>
            <p className="mt-2 text-xs text-muted">
              Count error {result.countError}, line error {result.lineError}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background/20 p-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
              {mode === "advanced" ? "Exploit view" : "Defense note"}
            </p>
            <p className="mt-2 text-sm text-foreground/88">
              {mode === "advanced"
                ? result.exploitFeedback
                : "MDFを本数に変換して、上位から何本守るかだけに集中しましょう。"}
            </p>
            {mode === "advanced" ? (
              <p className="mt-2 font-mono text-xs text-muted">
                Actual bluff {formatPercent(round.actualBluffFrequency)} | exploit loss{" "}
                {result.exploitPenalty.toFixed(1)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
