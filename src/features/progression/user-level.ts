// Caches the onboarding `currentLevel` on the client so the progression
// layer (and pages that don't fetch /for-you) can compute unlocks without
// an extra round-trip. The backend remains authoritative — this is only a
// derived cache, refreshed every time /for-you is read.

import type { UserLearningLevel } from "@/features/onboarding/types"

const KEY = "codiqo:python:user-level"
const VALID: UserLearningLevel[] = ["BEGINNER", "BASIC", "INTERMEDIATE"]

function isBrowser(): boolean {
  return typeof window !== "undefined"
}

function isValidLevel(value: string | null): value is UserLearningLevel {
  return value !== null && (VALID as string[]).includes(value)
}

export function getUserLevel(): UserLearningLevel | null {
  if (!isBrowser()) return null
  const raw = window.localStorage.getItem(KEY)
  return isValidLevel(raw) ? raw : null
}

export function setUserLevel(level: UserLearningLevel): void {
  if (!isBrowser()) return
  window.localStorage.setItem(KEY, level)
}

export function clearUserLevel(): void {
  if (!isBrowser()) return
  window.localStorage.removeItem(KEY)
}
