import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useLeaderboard } from "@/features/leaderboard/hooks/useLeaderboard";
import {
  LEAGUE_META,
  LEAGUE_ORDER,
} from "@/features/leaderboard/utils/leagueMeta";
import type { League } from "@/features/friends/types";

const LS_KEY = "codiqo:last-seen-league";

// Detects when the user's league changes (promotion or demotion) and
// surfaces a one-off toast. State persists in localStorage so we don't
// re-announce the same change across reloads.
export function useLeagueChangeNotifications(enabled: boolean) {
  const { data } = useLeaderboard({ enabled });
  const announced = useRef(false);

  useEffect(() => {
    if (!data?.league) return;
    if (typeof window === "undefined") return;
    if (announced.current) return;

    const stored = window.localStorage.getItem(LS_KEY) as League | null;
    if (stored && stored !== data.league) {
      const isPromotion =
        LEAGUE_ORDER.indexOf(data.league) > LEAGUE_ORDER.indexOf(stored);
      const meta = LEAGUE_META[data.league];
      toast.success(
        isPromotion ? `Promoted to ${meta.label}` : `Moved to ${meta.label}`,
        {
          description: isPromotion
            ? "Keep the momentum — you're climbing fast."
            : "A few rough days. Next week resets the bracket.",
        },
      );
      announced.current = true;
    }
    window.localStorage.setItem(LS_KEY, data.league);
  }, [data]);
}
