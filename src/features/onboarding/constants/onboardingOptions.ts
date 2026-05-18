import type {
  DailyLearningTime,
  LearningGoal,
  PreferredLearningFormat,
  ProgrammingLanguage,
  UserLearningLevel,
} from "@/features/onboarding/types";

export interface OnboardingOption<T extends string> {
  label: string;
  value: T;
}

export interface OnboardingStep<T extends string> {
  title: string;
  options: OnboardingOption<T>[];
}

export const languageStep: OnboardingStep<ProgrammingLanguage> = {
  title: "What do you want to learn?",
  options: [
    { label: "JavaScript", value: "JAVASCRIPT" },
    { label: "TypeScript", value: "TYPESCRIPT" },
    { label: "Python", value: "PYTHON" },
    { label: "HTML/CSS", value: "HTML_CSS" },
  ],
};

export const levelStep: OnboardingStep<UserLearningLevel> = {
  title: "What is your current level?",
  options: [
    { label: "I am a complete beginner", value: "BEGINNER" },
    { label: "I have some experience", value: "INTERMEDIATE" },
    { label: "I'm comfortable with the language", value: "ADVANCED" },
  ],
};

export const goalStep: OnboardingStep<LearningGoal> = {
  title: "What is your main learning goal?",
  options: [
    { label: "Start a career in tech", value: "CAREER" },
    { label: "Improve my university knowledge", value: "STUDY" },
    { label: "Build my own project", value: "PET_PROJECT" },
    { label: "Just explore programming", value: "JUST_FOR_FUN" },
  ],
};

export const dailyTimeStep: OnboardingStep<DailyLearningTime> = {
  title: "How much time do you want to learn daily?",
  options: [
    { label: "5 minutes", value: "FIVE_MIN" },
    { label: "10 minutes", value: "TEN_MIN" },
    { label: "15 minutes", value: "FIFTEEN_MIN" },
    { label: "30 minutes", value: "THIRTY_MIN" },
  ],
};

export const formatStep: OnboardingStep<PreferredLearningFormat> = {
  title: "What learning format do you prefer?",
  options: [
    { label: "Theory first, then practice", value: "THEORY_FIRST" },
    { label: "Jump straight into practice", value: "PRACTICE_FIRST" },
    { label: "Mixed format", value: "MIXED" },
  ],
};
