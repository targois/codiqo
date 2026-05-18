import { useQuery } from "@tanstack/react-query";
import { getSkillMastery } from "@/features/adaptive-learning/api/skillsApi";
import { queryKeys } from "@/shared/query/queryKeys";

export function useSkillMastery() {
  return useQuery({
    queryKey: queryKeys.skills.mastery,
    queryFn: getSkillMastery,
  });
}
