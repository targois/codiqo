import apiClient from "@/shared/api/client";
import type { RecommendationsResponse } from "@/features/recommendations/types";

export async function getRecommendations(): Promise<RecommendationsResponse> {
  const { data } = await apiClient.get<RecommendationsResponse>("/recommendations");
  return data;
}
