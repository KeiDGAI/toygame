import {
  BEGINNER_RANGE_TEMPLATES,
  INTERMEDIATE_RANGE_TEMPLATES,
} from "@/lib/constants";
import type { Mode, RangeHand, RangeTemplate } from "@/types/game";

function chooseTemplate(mode: Mode): RangeTemplate {
  const pool =
    mode === "beginner"
      ? BEGINNER_RANGE_TEMPLATES
      : INTERMEDIATE_RANGE_TEMPLATES;

  return pool[Math.floor(Math.random() * pool.length)];
}

export function generateRange(mode: Mode): RangeHand[] {
  const template = chooseTemplate(mode);

  return template.hands.map((label, index) => ({
    rank: index + 1,
    label,
  }));
}
