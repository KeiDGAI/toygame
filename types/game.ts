export type Mode = "beginner" | "intermediate" | "advanced";

export type EvaluationGrade =
  | "correct"
  | "under-defense"
  | "over-defense"
  | "line-mistake";

export interface RangeHand {
  rank: number;
  label: string;
}

export interface RangeTemplate {
  id: string;
  name: string;
  hands: string[];
}

export interface RoundState {
  potSize: number;
  betRatio: number;
  betSize: number;
  betPercentLabel: string;
  betLabel: string;
  mdf: number;
  bluffRatio: number;
  targetDefenseCount: number;
  range: RangeHand[];
  actualBluffFrequency: number;
}

export interface PlayerSelection {
  calledRanks: number[];
}

export interface EvaluationResult {
  grade: EvaluationGrade;
  selectedCount: number;
  selectedDefenseRate: number;
  defenseRateGap: number;
  countError: number;
  lineError: number;
  missedStrongCalls: number;
  weakCalls: number;
  evScore: number;
  exploitPenalty: number;
  exploitFeedback: string;
  feedback: string;
  idealCalledRanks: number[];
}

export interface BetSizeBucketStat {
  rounds: number;
  correct: number;
  averageCountError: number;
}

export interface StatsState {
  totalRounds: number;
  correctRounds: number;
  underDefenseCount: number;
  overDefenseCount: number;
  lineMistakeCount: number;
  averageMdfError: number;
  averageDefenseCountError: number;
  totalEV: number;
  totalUnderDefenseGap: number;
  totalOverDefenseGap: number;
  betSizeBucketStats: Record<string, BetSizeBucketStat>;
}

export interface SettingsState {
  mode: Mode;
  beginnerBetRatio: number;
  autoAdvanceMs: number;
}

export interface PersistedState {
  settings: SettingsState;
  stats: StatsState;
}
