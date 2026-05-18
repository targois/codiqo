import { useQuery } from "@tanstack/react-query";
import { getRecommendations } from "@/features/recommendations/api/recommendationsApi";
import { queryKeys } from "@/shared/query/queryKeys";

export function useRecommendations() {
  return useQuery({
    queryKey: queryKeys.recommendations.all,
    queryFn: getRecommendations,
  });
}
