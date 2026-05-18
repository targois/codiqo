import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  acceptFriendRequest,
  getFriends,
  getFriendsProgress,
  getPendingFriendRequests,
  rejectFriendRequest,
  sendFriendRequest,
} from "@/features/friends/api/friendsApi";
import { queryKeys } from "@/shared/query/queryKeys";

export function useFriends() {
  return useQuery({
    queryKey: queryKeys.friends.all,
    queryFn: getFriends,
  });
}

export function usePendingFriendRequests(opts?: { enabled?: boolean }) {
  return useQuery({
    queryKey: queryKeys.friends.pending,
    queryFn: getPendingFriendRequests,
    enabled: opts?.enabled ?? true,
    staleTime: 30_000,
  });
}

export function useFriendsProgress() {
  return useQuery({
    queryKey: queryKeys.friends.progress,
    queryFn: getFriendsProgress,
  });
}

// Mutations invalidate the related queries so the lists refresh without the
// caller having to know which keys to touch.
export function useSendFriendRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.friends.pending });
    },
  });
}

export function useAcceptFriendRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: acceptFriendRequest,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.friends.pending });
      qc.invalidateQueries({ queryKey: queryKeys.friends.all });
      qc.invalidateQueries({ queryKey: queryKeys.friends.progress });
    },
  });
}

export function useRejectFriendRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: rejectFriendRequest,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.friends.pending });
    },
  });
}
