import { RANGE_SIZE } from "@/lib/constants";

export function calcMdf(potSize: number, betSize: number) {
  return potSize / (potSize + betSize);
}

export function calcBluffRatio(potSize: number, betSize: number) {
  return betSize / (potSize + betSize);
}

export function calcTargetDefenseCount(mdf: number) {
  return Math.min(RANGE_SIZE, Math.max(0, Math.round(mdf * RANGE_SIZE)));
}

export function clampPercentage(value: number) {
  return Math.min(0.95, Math.max(0.05, value));
}

export function formatPercent(value: number) {
  return `${Math.round(value * 100)}%`;
}

export function formatSignedPercent(value: number) {
  const rounded = Math.round(value * 100);
  if (rounded === 0) {
    return "0%";
  }

  return `${rounded > 0 ? "+" : ""}${rounded}%`;
}
