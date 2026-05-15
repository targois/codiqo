import type { ProgrammingLanguage, UserLearningLevel } from "@/features/onboarding/types";

export type LessonDifficulty = "BEGINNER" | "BASIC" | "INTERMEDIATE" | "ADVANCED";

export interface TrackProgress {
  language: string;
  progressPercent: number;
}

export interface ForYouUser {
  username: string;
  displayName: string | null;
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
  progressPercent: number;
  completedLessons: number;
  totalLessons: number;
  language: string;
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
  tracks: TrackProgress[];
}
