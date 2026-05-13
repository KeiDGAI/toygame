import type { RangeHand } from "@/types/game";

interface RangeListProps {
  range: RangeHand[];
  calledRanks: number[];
  idealCalledRanks: number[];
  onToggle: (rank: number) => void;
}

export function RangeList({
  range,
  calledRanks,
  idealCalledRanks,
  onToggle,
}: RangeListProps) {
  const selected = new Set(calledRanks);
  const ideal = new Set(idealCalledRanks);

  return (
    <div className="rounded-[28px] border border-border bg-surface-strong p-3 shadow-[0_18px_60px_rgba(0,0,0,0.22)]">
      <div className="mb-3 flex items-center justify-between px-2">
        <div>
          <p className="text-sm font-semibold">Hero Range</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
            Call line from top to bottom
          </p>
        </div>
        <p className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
          10 hands fixed
        </p>
      </div>

      <div className="space-y-2">
        {range.map((hand) => {
          const isCalled = selected.has(hand.rank);
          const isIdeal = ideal.has(hand.rank);

          return (
            <button
              key={hand.rank}
              type="button"
              onClick={() => onToggle(hand.rank)}
              className={`flex w-full items-center justify-between rounded-2xl border px-3 py-3 text-left transition ${
                isCalled
                  ? "border-good/40 bg-good/12"
                  : "border-border bg-background/25 hover:border-accent/25 hover:bg-white/3"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/40 font-mono text-xs text-muted">
                  {hand.rank}
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold tracking-wide">
                    {hand.label}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                    {isIdeal ? "Inside theory line" : "Below theory line"}
                  </p>
                </div>
              </div>

              <div
                className={`rounded-full px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] ${
                  isCalled ? "bg-good text-[#042010]" : "bg-white/6 text-muted"
                }`}
              >
                {isCalled ? "Call" : "Fold"}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
