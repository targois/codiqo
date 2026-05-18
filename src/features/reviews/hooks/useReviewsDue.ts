import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getDueReviews, rateReview } from "@/features/reviews/api/reviewsApi";
import { queryKeys } from "@/shared/query/queryKeys";
import { emitProgressionEvent } from "@/shared/lib/progressionEvents";

export function useReviewsDue() {
  return useQuery({
    queryKey: queryKeys.reviews.due,
    queryFn: getDueReviews,
  });
}

export function useRateReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: rateReview,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.reviews.due });
      qc.invalidateQueries({ queryKey: queryKeys.skills.mastery });
      // Rating a review is a progression event — fan out to the orchestrator
      // so badge notifications, recs, and the rest refetch as a group.
      emitProgressionEvent("review-rated");
    },
  });
}
