import {
  DEFAULT_AUTO_ADVANCE_MS,
  DEFAULT_BEGINNER_BET_RATIO,
  DEFAULT_MODE,
  createEmptyStats,
} from "@/lib/constants";
import type { PersistedState, SettingsState, StatsState } from "@/types/game";

const STORAGE_KEY = "range-defense-trainer:v1";

export function createDefaultSettings(): SettingsState {
  return {
    mode: DEFAULT_MODE,
    beginnerBetRatio: DEFAULT_BEGINNER_BET_RATIO,
    autoAdvanceMs: DEFAULT_AUTO_ADVANCE_MS,
  };
}

export function loadPersistedState(): PersistedState {
  if (typeof window === "undefined") {
    return { settings: createDefaultSettings(), stats: createEmptyStats() };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return { settings: createDefaultSettings(), stats: createEmptyStats() };
    }

    const parsed = JSON.parse(raw) as Partial<PersistedState>;

    return {
      settings: {
        ...createDefaultSettings(),
        ...parsed.settings,
      },
      stats: {
        ...createEmptyStats(),
        ...parsed.stats,
      },
    };
  } catch {
    return { settings: createDefaultSettings(), stats: createEmptyStats() };
  }
}

export function savePersistedState(settings: SettingsState, stats: StatsState) {
  if (typeof window === "undefined") {
    return;
  }

  const payload: PersistedState = { settings, stats };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}
