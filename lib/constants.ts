import type { Mode, RangeTemplate, StatsState } from "@/types/game";

export const POT_OPTIONS = [20, 30, 40, 50, 80, 100] as const;

export const BET_RATIOS = [0.25, 0.33, 0.5, 0.75, 1, 1.5, 2] as const;

export const DEFAULT_MODE: Mode = "beginner";

export const DEFAULT_BEGINNER_BET_RATIO = 0.75;

export const DEFAULT_AUTO_ADVANCE_MS = 1800;

export const RANGE_SIZE = 10;

export const ADVANCED_BLUFF_OFFSETS = [-0.18, -0.1, 0, 0.1, 0.18] as const;

export const BEGINNER_RANGE_TEMPLATES: RangeTemplate[] = [
  {
    id: "broadway-ladder",
    name: "Broadway Ladder",
    hands: ["AA", "AK", "AQ", "AJ", "KQ", "KJ", "QJ", "QT", "JT", "T9"],
  },
  {
    id: "pair-heavy",
    name: "Pair Heavy",
    hands: ["AA", "KK", "QQ", "AK", "JJ", "AQ", "TT", "KQ", "99", "QJ"],
  },
  {
    id: "suited-run",
    name: "Suited Run",
    hands: ["AA", "AK", "AQ", "KQ", "KJ", "QJ", "JT", "T9", "98", "87"],
  },
];

export const INTERMEDIATE_RANGE_TEMPLATES: RangeTemplate[] = [
  ...BEGINNER_RANGE_TEMPLATES,
  {
    id: "connector-stack",
    name: "Connector Stack",
    hands: ["AA", "AK", "KQ", "QJ", "JT", "T9", "98", "87", "76", "65"],
  },
  {
    id: "ace-wheel",
    name: "Ace Wheel",
    hands: ["AA", "AK", "AQ", "A5", "A4", "A3", "A2", "KQ", "QJ", "JT"],
  },
  {
    id: "pair-to-draw",
    name: "Pair To Draw",
    hands: ["AA", "KK", "AK", "QQ", "AQ", "JJ", "T9", "98", "87", "76"],
  },
  {
    id: "merged-top",
    name: "Merged Top",
    hands: ["AA", "AK", "KK", "AQ", "KQ", "QQ", "QJ", "JT", "T9", "98"],
  },
];

export function createEmptyStats(): StatsState {
  return {
    totalRounds: 0,
    correctRounds: 0,
    underDefenseCount: 0,
    overDefenseCount: 0,
    lineMistakeCount: 0,
    averageMdfError: 0,
    averageDefenseCountError: 0,
    totalEV: 0,
    totalUnderDefenseGap: 0,
    totalOverDefenseGap: 0,
    betSizeBucketStats: {},
  };
}
