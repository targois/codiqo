import apiClient from "@/shared/api/client";
import { unwrapList } from "@/shared/api/unwrapList";
import type {
  DueReview,
  RateReviewRequest,
  ReviewsDueResponse,
} from "@/features/reviews/types";

export async function getDueReviews(): Promise<ReviewsDueResponse> {
  const { data } = await apiClient.get<unknown>("/reviews/due");
  // Accept both `{ reviews: [...] }` and a bare array.
  const reviews = unwrapList<DueReview>(data, "reviews", "items");
  return { reviews };
}

export async function rateReview(payload: RateReviewRequest): Promise<void> {
  await apiClient.post("/reviews/rate", payload);
}
