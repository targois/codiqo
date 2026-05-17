import { useSyncExternalStore } from "react"
import { isChallengeCompleted } from "@/shared/lib/challengeProgress"

// Subscribes to cross-tab storage events so the completion state stays in
// sync if the user solves the challenge in another tab. Server snapshot
// returns false because localStorage is unavailable during SSR.
function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {}
  window.addEventListener("storage", callback)
  return () => window.removeEventListener("storage", callback)
}

export function useChallengeCompletion(id: string | null): boolean {
  return useSyncExternalStore(
    subscribe,
    () => (id ? isChallengeCompleted(id) : false),
    () => false,
  )
}
