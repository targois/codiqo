// Lesson completion progress, persisted client-side.
// The authoritative XP/streak state lives on the backend (POST
// /api/lessons/:id/complete). This local store exists so the dashboard,
// track, and lesson sidebar reflect completion immediately and survive a
// page reload without depending on a backend progress endpoint that may
// not be wired up yet.

const KEY = "codiqo:python:completed-lessons"

function isBrowser(): boolean {
  return typeof window !== "undefined"
}

export function getCompletedLessonIds(): string[] {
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

export function isLessonCompleted(id: string): boolean {
  return getCompletedLessonIds().includes(id)
}

export function markLessonCompleted(id: string): void {
  if (!isBrowser()) return
  const current = new Set(getCompletedLessonIds())
  current.add(id)
  window.localStorage.setItem(KEY, JSON.stringify([...current]))
}

export function clearProgress(): void {
  if (!isBrowser()) return
  window.localStorage.removeItem(KEY)
}
