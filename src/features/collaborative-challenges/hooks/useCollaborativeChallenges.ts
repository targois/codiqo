import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createCollaborativeChallenge,
  getCollaborativeChallenges,
  joinCollaborativeChallenge,
} from "@/features/collaborative-challenges/api/collaborativeChallengesApi";
import { queryKeys } from "@/shared/query/queryKeys";

export function useCollaborativeChallenges() {
  return useQuery({
    queryKey: queryKeys.collaborativeChallenges.all,
    queryFn: getCollaborativeChallenges,
  });
}

export function useCreateCollaborativeChallenge() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createCollaborativeChallenge,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.collaborativeChallenges.all });
    },
  });
}

export function useJoinCollaborativeChallenge() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: joinCollaborativeChallenge,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.collaborativeChallenges.all });
    },
  });
}
