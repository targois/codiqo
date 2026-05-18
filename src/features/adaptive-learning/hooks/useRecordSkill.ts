import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recordSkillAttempt } from "@/features/adaptive-learning/api/skillsApi";
import type { RecordSkillResponse } from "@/features/adaptive-learning/types";
import { showBadgeUnlockToast } from "@/features/badges/components/BadgeUnlockToast";
import { queryKeys } from "@/shared/query/queryKeys";
import { emitProgressionEvent } from "@/shared/lib/progressionEvents";

// Wraps POST /skills/record so callers (quiz blocks, code validators) don't
// have to think about toasts, invalidation, or events. Just call
// `record({ skillTag, correct })` after each verdict.
export function useRecordSkill() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: recordSkillAttempt,
    onSuccess: (response: RecordSkillResponse) => {
      // Surface any badges that landed alongside this attempt — backend
      // returns them inline, so we don't need to wait for the next poll.
      response.newBadges?.forEach((badge, i) => {
        window.setTimeout(() => showBadgeUnlockToast(badge), i * 350);
      });

      qc.invalidateQueries({ queryKey: queryKeys.skills.mastery });
      qc.invalidateQueries({ queryKey: queryKeys.recommendations.all });
      qc.invalidateQueries({ queryKey: queryKeys.reviews.due });
      qc.invalidateQueries({ queryKey: queryKeys.badges.me });
      qc.invalidateQueries({ queryKey: queryKeys.badges.notifications });

      emitProgressionEvent("skill-recorded");
    },
  });
}
