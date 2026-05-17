import type { UserLearningLevel } from "@/features/onboarding/types"
import { pythonTrack } from "@/content/python/track/python.track"

// Maps the user's self-reported level to the curriculum module they should
// start in. Pre-entry modules stay accessible (the user can revisit them) but
// the dashboard's "current/recommended" lesson is anchored to the entry.
//
// The onboarding only collects BEGINNER / BASIC / INTERMEDIATE today; the
// curriculum has BEGINNER / INTERMEDIATE / ADVANCED tiers. The mapping below
// translates one to the other.
const LEVEL_TO_ENTRY_ORDER: Record<UserLearningLevel, number> = {
  BEGINNER: 1,      // "I am a complete beginner" → Module 1 (First Steps)
  BASIC: 3,         // "I know the basics"        → Module 3 (Data Collections)
  INTERMEDIATE: 5,  // "I have some experience"   → Module 5 (Advanced)
}

export function entryModuleOrderFor(level: UserLearningLevel | null | undefined): number {
  if (!level) return 1
  return LEVEL_TO_ENTRY_ORDER[level] ?? 1
}

export function entryModuleIdFor(level: UserLearningLevel | null | undefined): string | null {
  const order = entryModuleOrderFor(level)
  return pythonTrack.modules.find((m) => m.order === order)?.id ?? null
}

export function firstLessonInEntryFor(level: UserLearningLevel | null | undefined): string | null {
  const order = entryModuleOrderFor(level)
  const mod = pythonTrack.modules.find((m) => m.order === order)
  return mod?.lessonIds[0] ?? null
}
