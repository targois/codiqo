import type { SkillTag } from "@/features/adaptive-learning/types";

export interface Badge {
  id: string;
  slug: string;
  title: string;
  description: string;
  iconKey: string;
  skillTag: SkillTag | null;
  unlockedAt: string;
  isSeen: boolean;
}

// Minimal shape used when the API surfaces a brand-new unlock — used by
// /skills/record, /daily-challenge/:id/submit, /profile/badge-notifications.
export interface BadgeNotification {
  id: string;
  slug: string;
  title: string;
  iconKey: string;
}

export interface BadgeNotificationsResponse {
  newBadges: BadgeNotification[];
}
