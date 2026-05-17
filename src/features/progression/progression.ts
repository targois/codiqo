// Single source of truth for "where is the user in the curriculum?".
// Pages and the loader both consume this rather than re-deriving locally.

import type { UserLearningLevel } from "@/features/onboarding/types"
import { getCompletedLessonIds } from "@/shared/lib/progress"
import {
  entryModuleIdFor,
  entryModuleOrderFor,
  firstLessonInEntryFor,
} from "@/features/progression/level-entry"
import {
  findCurrentLessonId,
  findCurrentModuleId,
} from "@/features/progression/recommendation"
import { computeUnlockedIds } from "@/features/progression/unlock"
import { getUserLevel } from "@/features/progression/user-level"

export interface ProgressionState {
  level: UserLearningLevel | null
  entryModuleOrder: number
  entryModuleId: string | null
  completedIds: Set<string>
  unlockedIds: Set<string>
  currentLessonId: string | null
  currentModuleId: string | null
  recommendedLessonId: string | null
}

export function getProgressionState(): ProgressionState {
  const level = getUserLevel()
  const entryModuleOrder = entryModuleOrderFor(level)
  const entryModuleId = entryModuleIdFor(level)
  const completedIds = new Set(getCompletedLessonIds())
  const unlockedIds = computeUnlockedIds(completedIds, entryModuleOrder)
  const currentLessonId = findCurrentLessonId(completedIds, entryModuleOrder)
  const currentModuleId = findCurrentModuleId(completedIds, entryModuleOrder)

  // For a brand-new user, the recommendation is the entry module's first
  // lesson; once they've started, it tracks the next uncompleted lesson.
  const recommendedLessonId = currentLessonId ?? firstLessonInEntryFor(level)

  return {
    level,
    entryModuleOrder,
    entryModuleId,
    completedIds,
    unlockedIds,
    currentLessonId,
    currentModuleId,
    recommendedLessonId,
  }
}

export { entryModuleOrderFor, entryModuleIdFor, firstLessonInEntryFor }
export { computeUnlockedIds }
export { findCurrentLessonId, findCurrentModuleId }
export { getUserLevel, setUserLevel, clearUserLevel } from "@/features/progression/user-level"
