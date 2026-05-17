// Daily-challenge completion, persisted client-side. Mirrors the design of
// `@/shared/lib/progress` (lessons). Backend XP integration can hook in
// later; until then, the dashboard reflects completion immediately.

const KEY = "codiqo:python:completed-challenges"

function isBrowser(): boolean {
  return typeof window !== "undefined"
}

export function getCompletedChallengeIds(): string[] {
  if (!isBrowser()) return []
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : []
  } catch {
    return []
  }
}

export function isChallengeCompleted(id: string): boolean {
  return getCompletedChallengeIds().includes(id)
}

export function markChallengeCompleted(id: string): void {
  if (!isBrowser()) return
  const current = new Set(getCompletedChallengeIds())
  current.add(id)
  window.localStorage.setItem(KEY, JSON.stringify([...current]))
}
