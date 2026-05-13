import { calcTargetDefenseCount, formatPercent } from "@/lib/theory";
import type { EvaluationGrade, EvaluationResult, PlayerSelection, RoundState } from "@/types/game";

function buildIdealCalledRanks(targetDefenseCount: number) {
  return Array.from({ length: targetDefenseCount }, (_, index) => index + 1);
}

function countMismatches(selected: Set<number>, ideal: Set<number>) {
  let missedStrongCalls = 0;
  let weakCalls = 0;

  for (const rank of ideal) {
    if (!selected.has(rank)) {
      missedStrongCalls += 1;
    }
  }

  for (const rank of selected) {
    if (!ideal.has(rank)) {
      weakCalls += 1;
    }
  }

  return {
    missedStrongCalls,
    weakCalls,
    lineError: missedStrongCalls + weakCalls,
  };
}

function buildFeedback(
  grade: EvaluationGrade,
  round: RoundState,
) {
  if (grade === "correct") {
    return `この${round.betPercentLabel}ベットには上位${round.targetDefenseCount}本防衛でぴったりです。`;
  }

  if (grade === "under-defense") {
    return `守り不足です。MDF ${formatPercent(round.mdf)}なら上位${round.targetDefenseCount}本まで守れます。`;
  }

  if (grade === "over-defense") {
    return `守りすぎです。MDF ${formatPercent(round.mdf)}なら上位${round.targetDefenseCount}本で十分です。`;
  }

  return `本数は合っていますが、防衛ラインが崩れています。上位から連続して守る感覚を意識しましょう。`;
}

function buildExploitFeedback(
  round: RoundState,
  countError: number,
  selectedCount: number,
) {
  const actualTargetCount = calcTargetDefenseCount(round.actualBluffFrequency);

  if (countError === 0) {
    if (round.actualBluffFrequency > round.bluffRatio) {
      return `相手は理論よりブラフ多めです。本来は上位${actualTargetCount}本まで広げたくなる状況ですが、採点はMDF基準です。`;
    }

    if (round.actualBluffFrequency < round.bluffRatio) {
      return `相手は理論よりバリュー寄りです。本来は上位${actualTargetCount}本まで絞りたくなる状況ですが、採点はMDF基準です。`;
    }

    return "理論どおりの頻度で守れています。";
  }

  if (selectedCount < round.targetDefenseCount) {
    return `守り不足のとき、相手はブラフを増やして搾取しやすくなります。`;
  }

  return `守りすぎのとき、相手はよりバリュー寄りに寄せて得しやすくなります。`;
}

export function evaluateSelection(
  round: RoundState,
  selection: PlayerSelection,
): EvaluationResult {
  const selected = new Set(selection.calledRanks);
  const idealCalledRanks = buildIdealCalledRanks(round.targetDefenseCount);
  const ideal = new Set(idealCalledRanks);
  const selectedCount = selection.calledRanks.length;
  const selectedDefenseRate = selectedCount / round.range.length;
  const countError = Math.abs(selectedCount - round.targetDefenseCount);
  const defenseRateGap = selectedDefenseRate - round.mdf;
  const { missedStrongCalls, weakCalls, lineError } = countMismatches(selected, ideal);

  let grade: EvaluationGrade;

  if (selectedCount < round.targetDefenseCount) {
    grade = "under-defense";
  } else if (selectedCount > round.targetDefenseCount) {
    grade = "over-defense";
  } else if (lineError > 0) {
    grade = "line-mistake";
  } else {
    grade = "correct";
  }

  const countPenalty = countError * (round.potSize * 0.55);
  const linePenalty =
    missedStrongCalls * (round.potSize * 0.3) + weakCalls * (round.betSize * 0.3);
  const exploitPenalty =
    grade === "correct"
      ? 0
      : Math.abs(round.actualBluffFrequency - round.bluffRatio) *
        (round.potSize + round.betSize) *
        Math.max(1, countError);
  const evScore = Number((0 - countPenalty - linePenalty - exploitPenalty).toFixed(1));

  return {
    grade,
    selectedCount,
    selectedDefenseRate,
    defenseRateGap,
    countError,
    lineError,
    missedStrongCalls,
    weakCalls,
    evScore,
    exploitPenalty: Number(exploitPenalty.toFixed(1)),
    exploitFeedback: buildExploitFeedback(round, countError, selectedCount),
    feedback: buildFeedback(grade, round),
    idealCalledRanks,
  };
}
