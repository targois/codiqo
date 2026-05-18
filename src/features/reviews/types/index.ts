import type { SkillTag } from "@/features/adaptive-learning/types";

export interface DueReview {
  skillTag: SkillTag;
  nextReviewAt: string;
  intervalDays: number;
  repetitionCount: number;
  recommendedLessonId: string;
}

export interface ReviewsDueResponse {
  reviews: DueReview[];
}

// SM-2 quality grade: 0 = blackout, 5 = perfect recall.
export type ReviewQuality = 0 | 1 | 2 | 3 | 4 | 5;

export interface RateReviewRequest {
  skillTag: SkillTag;
  quality: ReviewQuality;
}
