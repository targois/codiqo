export type ProgrammingLanguage =
  | "JAVASCRIPT"
  | "TYPESCRIPT"
  | "PYTHON"
  | "HTML_CSS";

export type UserLearningLevel =
  | "BEGINNER"
  | "INTERMEDIATE"
  | "ADVANCED";

export type LearningGoal =
  | "CAREER"
  | "STUDY"
  | "PET_PROJECT"
  | "JUST_FOR_FUN";

export type DailyLearningTime =
  | "FIVE_MIN"
  | "TEN_MIN"
  | "FIFTEEN_MIN"
  | "THIRTY_MIN";

export type PreferredLearningFormat =
  | "THEORY_FIRST"
  | "PRACTICE_FIRST"
  | "MIXED";

export interface OnboardingProfile {
  id: string;
  userId: string;
  selectedLanguage: ProgrammingLanguage;
  currentLevel: UserLearningLevel;
  learningGoal: LearningGoal;
  dailyTime: DailyLearningTime;
  preferredFormat: PreferredLearningFormat;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CompleteOnboardingPayload {
  selectedLanguage: ProgrammingLanguage;
  currentLevel: UserLearningLevel;
  learningGoal: LearningGoal;
  dailyTime: DailyLearningTime;
  preferredFormat: PreferredLearningFormat;
}
