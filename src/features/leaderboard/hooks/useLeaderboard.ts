import { useQuery } from "@tanstack/react-query";
import { getLeaderboard } from "@/features/leaderboard/api/leaderboardApi";
import { queryKeys } from "@/shared/query/queryKeys";

export function useLeaderboard(opts?: { enabled?: boolean }) {
  return useQuery({
    queryKey: queryKeys.leaderboard.current,
    queryFn: getLeaderboard,
    enabled: opts?.enabled ?? true,
  });
}
