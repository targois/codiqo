"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { getToken } from "@/shared/lib/token";
import { queryKeys } from "@/shared/query/queryKeys";
import {
  useBadgeNotifications,
  useMarkBadgeNotificationsSeen,
} from "@/features/badges/hooks/useBadgeNotifications";
import { showBadgeUnlockToast } from "@/features/badges/components/BadgeUnlockToast";
import { useFriendRequestNotifications } from "@/features/notifications/hooks/useFriendRequestNotifications";
import { useLeagueChangeNotifications } from "@/features/notifications/hooks/useLeagueChangeNotifications";
import { onProgressionEvent } from "@/shared/lib/progressionEvents";

// Single mount-point for surfacing background notifications. Lives at the
// root layout so polling logic never gets scattered across pages.
//
// Hooks always run — auth-gating happens via React Query's `enabled` flag
// so hook order stays stable across renders and pages.
export default function NotificationOrchestrator() {
  const qc = useQueryClient();
  const pathname = usePathname();
  const [authed, setAuthed] = useState(false);

  // Re-check the cookie after mount (SSR can't see it) and on every
  // navigation, which is when login/logout will have just happened.
  useEffect(() => {
    setAuthed(Boolean(getToken()));
  }, [pathname]);

  const { data } = useBadgeNotifications({ enabled: authed });
  const { mutate: markSeen } = useMarkBadgeNotificationsSeen();

  // Sibling notification streams — each owns its own diff/toast logic so the
  // orchestrator stays a thin host. New streams plug in here.
  useFriendRequestNotifications(authed);
  useLeagueChangeNotifications(authed);

  // Track which badges we've already toasted in this session — backend
  // doesn't flip `isSeen` until we POST, so React Query can hand us the
  // same payload several times before the mutation lands.
  const shown = useRef<Set<string>>(new Set());

  // Refetch background queries after any completion event so fresh state
  // surfaces immediately rather than on the next focus.
  useEffect(() => {
    if (!authed) return;
    return onProgressionEvent(() => {
      qc.invalidateQueries({ queryKey: queryKeys.badges.notifications });
      qc.invalidateQueries({ queryKey: queryKeys.badges.me });
      qc.invalidateQueries({ queryKey: queryKeys.skills.mastery });
      qc.invalidateQueries({ queryKey: queryKeys.recommendations.all });
      qc.invalidateQueries({ queryKey: queryKeys.reviews.due });
      qc.invalidateQueries({ queryKey: queryKeys.leaderboard.current });
      qc.invalidateQueries({ queryKey: queryKeys.friends.progress });
    });
  }, [qc, authed]);

  // Surface unseen badges as toasts, then tell the server we've shown them.
  useEffect(() => {
    if (!data?.newBadges?.length) return;
    const fresh = data.newBadges.filter((b) => !shown.current.has(b.id));
    if (fresh.length === 0) return;

    fresh.forEach((badge, i) => {
      shown.current.add(badge.id);
      // Stagger so multiple unlocks read as a sequence, not a wall of toasts.
      window.setTimeout(() => showBadgeUnlockToast(badge), i * 350);
    });

    markSeen();
  }, [data, markSeen]);

  return null;
}
