// Glue between the static curriculum (this folder) and the renderer types in
// `@/features/lessons/types`. Pages call these helpers; the renderer never
// sees a "local" type — only the same `LessonPageData` / `TrackData` shapes
// it has always consumed.
//
// Unlock / current-lesson logic lives in `@/features/progression/*` — this
// loader only assembles the renderer-facing shapes from progression state.

import type {
  LessonContent,
  LessonMeta,
  LessonPageData,
  LessonPageModule,
  LessonSummary,
  ModuleSection,
  TrackData,
} from "@/features/lessons/types"
import type { LocalLesson, LocalModule } from "@/content/python/types"
import { pythonTrack } from "@/content/python/track/python.track"
import {
  findModuleForLesson,
  loadLesson,
  neighbours,
  totalLessonCount,
} from "@/content/python/lesson-registry"
import { getProgressionState } from "@/features/progression/progression"

function summariseLesson(lesson: LocalLesson): LessonSummary {
  return { id: lesson.id, title: lesson.title }
}

function moduleSection(
  mod: LocalModule,
  lessonsById: Map<string, LocalLesson>,
  completedIds: ReadonlySet<string>,
  unlockedIds: ReadonlySet<string>,
): ModuleSection {
  return {
    id: mod.id,
    title: mod.title,
    level: mod.level,
    order: mod.order,
    lessons: mod.lessonIds.map((id, index) => {
      const lesson = lessonsById.get(id)
      return toLessonMeta(lesson, id, mod, index, completedIds, unlockedIds)
    }),
  }
}

function toLessonMeta(
  lesson: LocalLesson | undefined,
  id: string,
  mod: LocalModule,
  indexInModule: number,
  completedIds: ReadonlySet<string>,
  unlockedIds: ReadonlySet<string>,
): LessonMeta {
  // Lessons are stub-listed in the track even before their files exist; if a
  // module references an id that hasn't been authored yet, we still render a
  // placeholder row instead of crashing the sidebar.
  const title = lesson?.title ?? id
  return {
    id,
    title,
    description: lesson?.description ?? "",
    difficulty: lesson?.difficulty ?? mod.level,
    estimatedMinutes: lesson?.estimatedMinutes ?? 5,
    xpReward: lesson?.xpReward ?? 10,
    moduleId: mod.id,
    order: indexInModule + 1,
    isCompleted: completedIds.has(id),
    isLocked: !unlockedIds.has(id),
  }
}

async function loadAllInModule(mod: LocalModule): Promise<Map<string, LocalLesson>> {
  const entries = await Promise.all(
    mod.lessonIds.map(async (id): Promise<[string, LocalLesson] | null> => {
      const lesson = await loadLesson(id)
      return lesson ? [id, lesson] : null
    }),
  )
  const map = new Map<string, LocalLesson>()
  for (const entry of entries) {
    if (entry) map.set(entry[0], entry[1])
  }
  return map
}

async function loadAllModules(): Promise<Map<string, LocalLesson>> {
  const result = new Map<string, LocalLesson>()
  await Promise.all(
    pythonTrack.modules.map(async (mod) => {
      const partial = await loadAllInModule(mod)
      partial.forEach((value, key) => result.set(key, value))
    }),
  )
  return result
}

function lessonContentFor(lesson: LocalLesson, meta: LessonMeta): LessonContent {
  return {
    ...meta,
    title: lesson.title,
    description: lesson.description,
    difficulty: lesson.difficulty,
    estimatedMinutes: lesson.estimatedMinutes,
    xpReward: lesson.xpReward,
    blocks: lesson.blocks,
  }
}

export async function buildLessonPageData(lessonId: string): Promise<LessonPageData | null> {
  const lesson = await loadLesson(lessonId)
  if (!lesson) return null

  const lessonModule = findModuleForLesson(lessonId)
  if (!lessonModule) return null

  const progression = getProgressionState()

  // For the sidebar we need every lesson's title/meta — load them all in
  // parallel. Each lesson is its own chunk so this fans out fetches but
  // remains lightweight on bandwidth.
  const lessonsById = await loadAllModules()
  // Make sure the active lesson is present even if its loader was missed
  // (e.g. typo in the registry would have failed earlier).
  lessonsById.set(lessonId, lesson)

  const indexInModule = lessonModule.lessonIds.indexOf(lessonId)
  const meta = toLessonMeta(
    lesson,
    lessonId,
    lessonModule,
    indexInModule,
    progression.completedIds,
    progression.unlockedIds,
  )
  const lessonContent = lessonContentFor(lesson, meta)

  const { prev, next } = neighbours(lessonId)

  const pageModule: LessonPageModule = {
    id: lessonModule.id,
    title: lessonModule.title,
    level: lessonModule.level,
  }

  const modules: ModuleSection[] = pythonTrack.modules.map((m) =>
    moduleSection(m, lessonsById, progression.completedIds, progression.unlockedIds),
  )

  return {
    lesson: lessonContent,
    prevLesson: prev ? summariseLesson(lessonsById.get(prev) ?? { ...lesson, id: prev, title: prev }) : null,
    nextLesson: next ? summariseLesson(lessonsById.get(next) ?? { ...lesson, id: next, title: next }) : null,
    module: pageModule,
    modules,
  }
}

export async function buildTrackData(): Promise<TrackData> {
  const progression = getProgressionState()
  const lessonsById = await loadAllModules()

  const modules: ModuleSection[] = pythonTrack.modules.map((m) =>
    moduleSection(m, lessonsById, progression.completedIds, progression.unlockedIds),
  )

  const total = totalLessonCount()
  const completed = progression.completedIds.size
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0

  return {
    language: pythonTrack.language,
    modules,
    totalLessons: total,
    completedLessons: completed,
    progressPercent,
    // Pages should highlight the entry-aware current lesson, not lesson-1.
    currentLessonId: progression.currentLessonId,
  }
}
