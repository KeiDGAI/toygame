import { createEmptyStats } from "@/lib/constants";
import type { EvaluationResult, RoundState, StatsState } from "@/types/game";

function average(currentAverage: number, currentCount: number, nextValue: number) {
  return (currentAverage * currentCount + nextValue) / (currentCount + 1);
}

export function updateStats(
  current: StatsState,
  round: RoundState,
  result: EvaluationResult,
): StatsState {
  const next = structuredClone(current ?? createEmptyStats());
  const bucketKey = round.betPercentLabel;
  const bucket = next.betSizeBucketStats[bucketKey] ?? {
    rounds: 0,
    correct: 0,
    averageCountError: 0,
  };

  const nextRounds = next.totalRounds + 1;

  next.totalRounds = nextRounds;
  next.correctRounds += result.grade === "correct" ? 1 : 0;
  next.underDefenseCount += result.grade === "under-defense" ? 1 : 0;
  next.overDefenseCount += result.grade === "over-defense" ? 1 : 0;
  next.lineMistakeCount += result.grade === "line-mistake" ? 1 : 0;
  next.totalEV = Number((next.totalEV + result.evScore).toFixed(1));
  next.averageMdfError = average(
    next.averageMdfError,
    current.totalRounds,
    Math.abs(result.defenseRateGap),
  );
  next.averageDefenseCountError = average(
    next.averageDefenseCountError,
    current.totalRounds,
    result.countError,
  );
  next.totalUnderDefenseGap += Math.max(0, round.targetDefenseCount - result.selectedCount);
  next.totalOverDefenseGap += Math.max(0, result.selectedCount - round.targetDefenseCount);

  bucket.averageCountError = average(
    bucket.averageCountError,
    bucket.rounds,
    result.countError,
  );
  bucket.rounds += 1;
  bucket.correct += result.grade === "correct" ? 1 : 0;

  next.betSizeBucketStats[bucketKey] = bucket;

  return next;
}
