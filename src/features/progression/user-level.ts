// Caches the onboarding `currentLevel` on the client so the progression
// layer (and pages that don't fetch /for-you) can compute unlocks without
// an extra round-trip. The backend remains authoritative — this is only a
// derived cache, refreshed every time /for-you is read.

import type { UserLearningLevel } from "@/features/onboarding/types"

const KEY = "codiqo:python:user-level"
const VALID: UserLearningLevel[] = ["BEGINNER", "INTERMEDIATE", "ADVANCED"]

function isBrowser(): boolean {
  return typeof window !== "undefined"
}

function isValidLevel(value: string | null): value is UserLearningLevel {
  return value !== null && (VALID as string[]).includes(value)
}

export function getUserLevel(): UserLearningLevel | null {
  if (!isBrowser()) return null
  const raw = window.localStorage.getItem(KEY)
  // Legacy BASIC values (pre-enum-cleanup) silently migrate to BEGINNER per
  // the backend contract — keeps existing users from getting stuck on read.
  if (raw === "BASIC") {
    window.localStorage.setItem(KEY, "BEGINNER")
    return "BEGINNER"
  }
  return isValidLevel(raw) ? raw : null
}

export function setUserLevel(level: UserLearningLevel | "BASIC"): void {
  if (!isBrowser()) return
  // Defensive: if the backend still emits the legacy BASIC enum value we
  // migrate it on the wire so the rest of the app never sees it.
  const normalized: UserLearningLevel = level === "BASIC" ? "BEGINNER" : level
  window.localStorage.setItem(KEY, normalized)
}

export function clearUserLevel(): void {
  if (!isBrowser()) return
  window.localStorage.removeItem(KEY)
}
