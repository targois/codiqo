import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getBadgeNotifications,
  markBadgeNotificationsSeen,
} from "@/features/badges/api/badgesApi";
import { queryKeys } from "@/shared/query/queryKeys";

export function useBadgeNotifications(opts?: { enabled?: boolean }) {
  return useQuery({
    queryKey: queryKeys.badges.notifications,
    queryFn: getBadgeNotifications,
    // Surface new badges quickly without polling the server constantly —
    // QueryProvider already refetches on window focus.
    staleTime: 15_000,
    enabled: opts?.enabled ?? true,
  });
}

export function useMarkBadgeNotificationsSeen() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: markBadgeNotificationsSeen,
    onSuccess: () => {
      // Optimistically clear pending notifications, then refresh the badge
      // list so `isSeen` flips on each card.
      qc.setQueryData(queryKeys.badges.notifications, { newBadges: [] });
      qc.invalidateQueries({ queryKey: queryKeys.badges.me });
    },
  });
}
