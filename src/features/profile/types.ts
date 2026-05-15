export interface ProfileData {
  id: string;
  username: string;
  email: string;
  displayName: string | null;
  selectedLanguage: string | null;
  xp: number;
  level: number;
  streak: number;
  completedLessons: number;
  isOnboardingComplete: boolean;
  createdAt: string;
}
