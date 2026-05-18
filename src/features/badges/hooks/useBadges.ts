import { useQuery } from "@tanstack/react-query";
import { getMyBadges } from "@/features/badges/api/badgesApi";
import { queryKeys } from "@/shared/query/queryKeys";

export function useBadges() {
  return useQuery({
    queryKey: queryKeys.badges.me,
    queryFn: getMyBadges,
  });
}
