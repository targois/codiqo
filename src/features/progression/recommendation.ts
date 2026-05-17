import { pythonTrack } from "@/content/python/track/python.track"

// The "current" lesson is the first uncompleted lesson at or after the
// entry module. Returning null means the user has finished everything
// from their entry point onward.
export function findCurrentLessonId(
  completedIds: ReadonlySet<string>,
  entryModuleOrder: number,
): string | null {
  for (const mod of pythonTrack.modules) {
    if (mod.order < entryModuleOrder) continue
    for (const id of mod.lessonIds) {
      if (!completedIds.has(id)) return id
    }
  }
  return null
}

export function findCurrentModuleId(
  completedIds: ReadonlySet<string>,
  entryModuleOrder: number,
): string | null {
  const currentLessonId = findCurrentLessonId(completedIds, entryModuleOrder)
  if (!currentLessonId) return null
  return pythonTrack.modules.find((m) => m.lessonIds.includes(currentLessonId))?.id ?? null
}
