import { formatPercent } from "@/lib/theory";
import type { StatsState } from "@/types/game";

interface StatsBarProps {
  stats: StatsState;
}

function formatSignedCount(value: number) {
  if (value === 0) {
    return "0";
  }

  return value > 0 ? `+${value.toFixed(1)}` : value.toFixed(1);
}

export function StatsBar({ stats }: StatsBarProps) {
  const accuracy =
    stats.totalRounds === 0 ? 0 : stats.correctRounds / stats.totalRounds;
  const underTrend =
    stats.totalRounds === 0 ? 0 : stats.totalUnderDefenseGap / stats.totalRounds;
  const overTrend =
    stats.totalRounds === 0 ? 0 : stats.totalOverDefenseGap / stats.totalRounds;
  const buckets = Object.entries(stats.betSizeBucketStats)
    .sort((a, b) => Number.parseInt(a[0], 10) - Number.parseInt(b[0], 10))
    .slice(0, 4);

  return (
    <section className="rounded-[28px] border border-border bg-surface-strong p-4 shadow-[0_18px_60px_rgba(0,0,0,0.18)]">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Rounds</p>
          <p className="mt-2 font-mono text-xl">{stats.totalRounds}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Accuracy</p>
          <p className="mt-2 font-mono text-xl">{formatPercent(accuracy)}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Avg MDF error</p>
          <p className="mt-2 font-mono text-xl">{formatPercent(stats.averageMdfError)}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Total EV</p>
          <p className={`mt-2 font-mono text-xl ${stats.totalEV === 0 ? "text-foreground" : stats.totalEV > 0 ? "text-good" : "text-bad"}`}>
            {stats.totalEV > 0 ? `+${stats.totalEV.toFixed(1)}` : stats.totalEV.toFixed(1)}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-[1.2fr_1fr]">
        <div className="rounded-2xl border border-border bg-background/20 p-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
            Defense bias
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-muted">Under-defense trend</p>
              <p className="mt-1 font-mono text-lg text-bad">
                {formatSignedCount(0 - underTrend)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">Over-defense trend</p>
              <p className="mt-1 font-mono text-lg text-warn">
                {formatSignedCount(overTrend)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-background/20 p-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
            Bet size results
          </p>
          <div className="mt-3 space-y-2">
            {buckets.length === 0 ? (
              <p className="text-sm text-muted">No hands yet.</p>
            ) : (
              buckets.map(([label, bucket]) => (
                <div key={label} className="flex items-center justify-between text-sm">
                  <span className="font-mono text-foreground">{label}</span>
                  <span className="font-mono text-muted">
                    {bucket.correct}/{bucket.rounds}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
