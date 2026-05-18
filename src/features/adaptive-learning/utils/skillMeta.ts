import type { SkillTag } from "@/features/adaptive-learning/types";

interface SkillMeta {
  label: string;
  hue: string;
}

// Display metadata for each backend skill tag. `hue` is the base accent
// color — opacity is modulated by mastery * confidence at render time so we
// don't expose raw Bayesian numbers but still communicate intensity.
export const SKILL_META: Record<SkillTag, SkillMeta> = {
  VARIABLES:    { label: "Variables",    hue: "#4F46E5" },
  LOOPS:        { label: "Loops",        hue: "#BEF264" },
  FUNCTIONS:    { label: "Functions",    hue: "#22D3EE" },
  RECURSION:    { label: "Recursion",    hue: "#A855F7" },
  OOP:          { label: "OOP",          hue: "#F472B6" },
  CONDITIONS:   { label: "Conditions",   hue: "#FBBF24" },
  LISTS:        { label: "Lists",        hue: "#34D399" },
  DICTIONARIES: { label: "Dictionaries", hue: "#FB923C" },
  STRINGS:      { label: "Strings",      hue: "#60A5FA" },
  ARRAYS:       { label: "Arrays",       hue: "#F87171" },
};

// Translates raw mastery into a single human-readable status. Thresholds
// match the visual buckets used in the CompetencyMap.
export type MasteryLevel = "needs-practice" | "improving" | "strong" | "mastered";

export function masteryLevel(score: number, confidence: number): MasteryLevel {
  // Confidence acts as a damper — high mastery with low confidence is still
  // "improving" because the BKT model isn't sure yet.
  const effective = score * (0.4 + 0.6 * confidence);
  if (effective >= 0.8) return "mastered";
  if (effective >= 0.6) return "strong";
  if (effective >= 0.35) return "improving";
  return "needs-practice";
}

export const MASTERY_LABEL: Record<MasteryLevel, string> = {
  "mastered": "Mastered",
  "strong": "Strong",
  "improving": "Improving",
  "needs-practice": "Needs practice",
};

export const MASTERY_TONE: Record<MasteryLevel, { fg: string; bg: string }> = {
  "mastered":       { fg: "#BEF264", bg: "rgba(190,242,100,0.14)" },
  "strong":         { fg: "#22D3EE", bg: "rgba(34,211,238,0.12)" },
  "improving":      { fg: "#FBBF24", bg: "rgba(251,191,36,0.14)" },
  "needs-practice": { fg: "#F87171", bg: "rgba(248,113,113,0.12)" },
};
