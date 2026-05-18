import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { usePendingFriendRequests } from "@/features/friends/hooks/useFriends";

// Watches incoming pending friend requests and surfaces a toast whenever
// the set grows. We diff against a ref of previously-seen ids so we only
// announce *new* requests, not the list every time it refetches.
export function useFriendRequestNotifications(enabled: boolean) {
  const { data } = usePendingFriendRequests({ enabled });
  const seenIds = useRef<Set<string>>(new Set());
  // Skip the first payload — we don't want a notification storm the first
  // time the orchestrator mounts.
  const hydrated = useRef(false);

  useEffect(() => {
    if (!data) return;
    const incoming = data.filter((r) => r.direction === "received");

    if (!hydrated.current) {
      incoming.forEach((r) => seenIds.current.add(r.id));
      hydrated.current = true;
      return;
    }

    incoming.forEach((req) => {
      if (seenIds.current.has(req.id)) return;
      seenIds.current.add(req.id);
      const name = req.displayName ?? req.username;
      toast(`Friend request from @${req.username}`, {
        description: name !== req.username ? name : undefined,
      });
    });
  }, [data]);
}
