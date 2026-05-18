export type CollaborativeChallengeStatus = "ACTIVE" | "COMPLETED" | "EXPIRED";

export interface CollaborativeParticipant {
  userId: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  xpContributed: number;
}

export interface CollaborativeChallenge {
  id: string;
  title: string;
  description: string | null;
  // Backend names: xpGoal (10–5000) + expiresAt (ISO, min +1 day). The
  // response normalizer also accepts legacy `targetXp` / `deadline` so we
  // survive older payloads.
  xpGoal: number;
  currentXp: number;
  status: CollaborativeChallengeStatus;
  createdAt: string;
  expiresAt: string;
  participants: CollaborativeParticipant[];
}

export interface CreateCollaborativeChallengePayload {
  title: string;
  description?: string;
  // Integer between 10 and 5000.
  xpGoal: number;
  // ISO date string, must be at least 1 day in the future.
  expiresAt: string;
}

export interface JoinCollaborativeChallengePayload {
  challengeId: string;
}
