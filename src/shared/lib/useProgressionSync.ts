import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/query/queryKeys";
import {
  emitProgressionEvent,
  type ProgressionEventType,
} from "@/shared/lib/progressionEvents";

// Manual escape hatch for components that mutate progression outside of one
// of the typed mutations (e.g. a runtime validator that posts directly).
// Returns a single `sync(eventType)` function:
//   - emits the progression event (so NotificationOrchestrator can react)
//   - invalidates every progression-derived query in one pass
//
// For the common case — submitting through a typed mutation — the mutation
// already invalidates its own keys; you don't need this hook.
export function useProgressionSync() {
  const qc = useQueryClient();

  return useCallback(
    (type: ProgressionEventType) => {
      emitProgressionEvent(type);
      qc.invalidateQueries({ queryKey: queryKeys.badges.notifications });
      qc.invalidateQueries({ queryKey: queryKeys.badges.me });
      qc.invalidateQueries({ queryKey: queryKeys.skills.mastery });
      qc.invalidateQueries({ queryKey: queryKeys.recommendations.all });
      qc.invalidateQueries({ queryKey: queryKeys.reviews.due });
      qc.invalidateQueries({ queryKey: queryKeys.leaderboard.current });
      qc.invalidateQueries({ queryKey: queryKeys.friends.progress });
    },
    [qc],
  );
}
