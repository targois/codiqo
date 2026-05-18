import type { SkillTag } from "@/features/adaptive-learning/types";

export type RecommendationType = "REVIEW" | "PRACTICE" | "ADVANCE" | "NEW";

export interface WeakSkill {
  skill: SkillTag;
  masteryScore: number;
}

export interface Recommendation {
  type: RecommendationType;
  lessonId: string;
  skill: SkillTag;
  reason: string;
}

export interface RecommendationsResponse {
  weakSkills: WeakSkill[];
  recommendations: Recommendation[];
}
