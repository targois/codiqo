import { pythonTrack } from "@/content/python/track/python.track"

// Rules:
//   1. Modules with order < entryModuleOrder are fully unlocked from the
//      start so the user can review beginner material whenever they want.
//   2. Within and after the entry module, a lesson unlocks only when every
//      preceding lesson in the entry-and-after sequence is completed.
export function computeUnlockedIds(
  completedIds: ReadonlySet<string>,
  entryModuleOrder: number,
): Set<string> {
  const unlocked = new Set<string>()
  let unlockNext = true

  for (const mod of pythonTrack.modules) {
    if (mod.order < entryModuleOrder) {
      mod.lessonIds.forEach((id) => unlocked.add(id))
      continue
    }
    for (const id of mod.lessonIds) {
      if (unlockNext) {
        unlocked.add(id)
        unlockNext = completedIds.has(id)
      }
    }
  }
  return unlocked
}

export function isLessonUnlocked(
  lessonId: string,
  completedIds: ReadonlySet<string>,
  entryModuleOrder: number,
): boolean {
  return computeUnlockedIds(completedIds, entryModuleOrder).has(lessonId)
}
