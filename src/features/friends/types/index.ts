// Friend records shared across the friends + leaderboard surfaces. League
// is duplicated here (rather than imported from leaderboard) to avoid a
// circular feature dependency — both features share the same string union.
export type League = "BRONZE" | "SILVER" | "GOLD" | "PLATINUM" | "DIAMOND";

export interface FriendSummary {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  xp: number;
  level: number;
  streak: number;
  league: League;
}

export interface FriendProgress extends FriendSummary {
  completedLessons: number;
}

// Inbox vs outbox views derive from the same payload — backend tags each
// pending row with a direction so the UI can split them.
export type FriendRequestDirection = "sent" | "received";

export interface PendingFriendRequest {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  direction: FriendRequestDirection;
  createdAt: string;
}

export interface FriendRequestPayload {
  username: string;
}

export interface FriendActionPayload {
  // Backend uses the friendship row id (UUID) for accept/reject — the
  // `id` field on PendingFriendRequest is that same UUID, just renamed
  // here so the wire contract is explicit.
  friendshipId: string;
}
