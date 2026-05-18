import apiClient from "@/shared/api/client";
import { unwrapList } from "@/shared/api/unwrapList";
import type { LeaderboardResponse, LeaderboardUser } from "@/features/leaderboard/types";

export async function getLeaderboard(): Promise<LeaderboardResponse> {
  const { data } = await apiClient.get<unknown>("/leaderboard");
  // Defensive: backend may return the users array under a different key, or
  // omit fields like `id`. We normalize once here so every consumer sees
  // the full shape.
  const raw = (data ?? {}) as Partial<LeaderboardResponse> & { users?: unknown };
  const users = unwrapList<LeaderboardUser>(raw.users, "users", "items").map(
    (u, index) => ({
      id: u.id ?? `${u.username ?? "anon"}-${u.rank ?? index}`,
      username: u.username ?? "",
      displayName: u.displayName ?? null,
      avatarUrl: u.avatarUrl ?? null,
      xp: u.xp ?? 0,
      level: u.level ?? 1,
      streak: u.streak ?? 0,
      rank: u.rank ?? index + 1,
      isMe: Boolean(u.isMe),
    }),
  );
  return {
    league: raw.league ?? "BRONZE",
    rank: raw.rank ?? 0,
    users,
  };
}
