import {
  ADVANCED_BLUFF_OFFSETS,
  BET_RATIOS,
  POT_OPTIONS,
} from "@/lib/constants";
import { generateRange } from "@/lib/range-generator";
import {
  calcBluffRatio,
  calcMdf,
  calcTargetDefenseCount,
  clampPercentage,
} from "@/lib/theory";
import type { Mode, RoundState } from "@/types/game";

function formatBetPercentLabel(betRatio: number) {
  return `${Math.round(betRatio * 100)}%`;
}

function formatBetLabel(betSize: number) {
  const rounded = Number.isInteger(betSize) ? betSize : Number(betSize.toFixed(1));
  return `${rounded}`;
}

function pickRandom<T>(items: readonly T[]) {
  return items[Math.floor(Math.random() * items.length)];
}

export function createRound(
  mode: Mode,
  beginnerBetRatio: number,
): RoundState {
  const potSize = pickRandom(POT_OPTIONS);
  const betRatio = mode === "beginner" ? beginnerBetRatio : pickRandom(BET_RATIOS);
  const rawBetSize = potSize * betRatio;
  const betSize = Number(rawBetSize.toFixed(2));
  const mdf = calcMdf(potSize, betSize);
  const bluffRatio = calcBluffRatio(potSize, betSize);
  const advancedOffset = mode === "advanced" ? pickRandom(ADVANCED_BLUFF_OFFSETS) : 0;
  const actualBluffFrequency = clampPercentage(bluffRatio + advancedOffset);

  return {
    potSize,
    betRatio,
    betSize,
    betPercentLabel: formatBetPercentLabel(betRatio),
    betLabel: formatBetLabel(betSize),
    mdf,
    bluffRatio,
    targetDefenseCount: calcTargetDefenseCount(mdf),
    range: generateRange(mode),
    actualBluffFrequency,
  };
}
