// Shared with the badges feature — badges are tagged with the same skill
// taxonomy used by the BKT mastery tracker.
export type SkillTag =
  | "VARIABLES"
  | "LOOPS"
  | "FUNCTIONS"
  | "RECURSION"
  | "OOP"
  | "CONDITIONS"
  | "LISTS"
  | "DICTIONARIES"
  | "STRINGS"
  | "ARRAYS";

export const ALL_SKILL_TAGS: readonly SkillTag[] = [
  "VARIABLES",
  "LOOPS",
  "FUNCTIONS",
  "RECURSION",
  "OOP",
  "CONDITIONS",
  "LISTS",
  "DICTIONARIES",
  "STRINGS",
  "ARRAYS",
];

export interface SkillMastery {
  skillTag: SkillTag;
  masteryScore: number;
  confidenceLevel: number;
  correctAnswers: number;
  incorrectAnswers: number;
  totalAttempts: number;
}

export interface RecordSkillRequest {
  skillTag: SkillTag;
  correct: boolean;
}

export interface RecordSkillResponse {
  mastery: SkillMastery;
  newBadges: Array<{
    id: string;
    slug: string;
    title: string;
    iconKey: string;
  }>;
}
