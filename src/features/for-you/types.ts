import type { ProgrammingLanguage, UserLearningLevel } from "@/features/onboarding/types";

export type LessonDifficulty = "BEGINNER" | "BASIC" | "INTERMEDIATE";

export interface ForYouUser {
  xp: number;
  streak: number;
  level: number;
}

export interface ForYouOnboarding {
  selectedLanguage: ProgrammingLanguage;
  currentLevel: UserLearningLevel;
}

export interface DailyProgress {
  completedLessons: number;
  totalLessons: number;
}

export interface RecommendedLesson {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  xpReward: number;
  difficulty: LessonDifficulty;
}

export interface NextLesson {
  id: string;
  title: string;
  isCompleted: boolean;
  isLocked: boolean;
}

export interface ForYouStats {
  completedLessons: number;
  totalMinutesLearned: number;
}

export interface ForYouData {
  user: ForYouUser;
  onboarding: ForYouOnboarding | null;
  dailyProgress: DailyProgress;
  recommendedLesson: RecommendedLesson | null;
  nextLessons: NextLesson[];
  stats: ForYouStats;
}
