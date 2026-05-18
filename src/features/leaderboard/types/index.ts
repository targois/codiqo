import type { League } from "@/features/friends/types";

export type { League };

export interface LeaderboardUser {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  xp: number;
  level: number;
  streak: number;
  // Position within the league, 1-indexed.
  rank: number;
  // True for the row representing the currently authenticated user.
  isMe: boolean;
}

export interface LeaderboardResponse {
  league: League;
  rank: number;
  users: LeaderboardUser[];
}
