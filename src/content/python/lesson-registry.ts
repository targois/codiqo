import type { LocalLesson, LocalModule } from "@/content/python/types"
import { pythonTrack } from "@/content/python/track/python.track"

// Static map of lesson id → dynamic loader. Each entry produces a separate
// chunk so the curriculum doesn't bloat the main bundle.
type LessonLoader = () => Promise<{ lesson: LocalLesson }>

const LOADERS: Record<string, LessonLoader> = {
  // Module 1 — First Steps in Python
  "python-print-first-output": () => import("./lessons/python-print-first-output.lesson"),
  "python-variables": () => import("./lessons/python-variables.lesson"),
  "python-data-types": () => import("./lessons/python-data-types.lesson"),
  "python-comments": () => import("./lessons/python-comments.lesson"),
  "python-math-operations": () => import("./lessons/python-math-operations.lesson"),
  "python-text-strings": () => import("./lessons/python-text-strings.lesson"),
  "python-user-input": () => import("./lessons/python-user-input.lesson"),

  // Module 2 — Program Logic
  "python-if-else": () => import("./lessons/python-if-else.lesson"),
  "python-elif": () => import("./lessons/python-elif.lesson"),
  "python-comparison-operators": () => import("./lessons/python-comparison-operators.lesson"),
  "python-logical-operators": () => import("./lessons/python-logical-operators.lesson"),
  "python-booleans": () => import("./lessons/python-booleans.lesson"),
  "python-score-calculator-mini": () => import("./lessons/python-score-calculator-mini.lesson"),

  // Module 3 — Data Collections
  "python-lists": () => import("./lessons/python-lists.lesson"),
  "python-indexes-slices": () => import("./lessons/python-indexes-slices.lesson"),
  "python-list-methods": () => import("./lessons/python-list-methods.lesson"),
  "python-for-loop": () => import("./lessons/python-for-loop.lesson"),
  "python-while-loop": () => import("./lessons/python-while-loop.lesson"),
  "python-dictionaries": () => import("./lessons/python-dictionaries.lesson"),
  "python-tuples": () => import("./lessons/python-tuples.lesson"),
  "python-sets": () => import("./lessons/python-sets.lesson"),

  // Module 4 — Functions and Code Structure
  "python-functions": () => import("./lessons/python-functions.lesson"),
  "python-function-parameters": () => import("./lessons/python-function-parameters.lesson"),
  "python-return": () => import("./lessons/python-return.lesson"),
  "python-scope": () => import("./lessons/python-scope.lesson"),
  "python-try-except": () => import("./lessons/python-try-except.lesson"),
  "python-xp-tracker-mini": () => import("./lessons/python-xp-tracker-mini.lesson"),

  // Module 5 — Writing Code Like a Developer
  "python-list-comprehension": () => import("./lessons/python-list-comprehension.lesson"),
  "python-lambda": () => import("./lessons/python-lambda.lesson"),
  "python-functional-tools": () => import("./lessons/python-functional-tools.lesson"),
  "python-files": () => import("./lessons/python-files.lesson"),
  "python-modules": () => import("./lessons/python-modules.lesson"),
  "python-classes": () => import("./lessons/python-classes.lesson"),
  "python-class-methods": () => import("./lessons/python-class-methods.lesson"),
  "python-inheritance": () => import("./lessons/python-inheritance.lesson"),
}

export async function loadLesson(id: string): Promise<LocalLesson | null> {
  const loader = LOADERS[id]
  if (!loader) return null
  const mod = await loader()
  return mod.lesson
}

export function lessonExists(id: string): boolean {
  return id in LOADERS
}

export function listLessonIds(): string[] {
  return Object.keys(LOADERS)
}

export function findModuleForLesson(lessonId: string): LocalModule | null {
  return pythonTrack.modules.find((m) => m.lessonIds.includes(lessonId)) ?? null
}

export function getModuleByOrder(order: number): LocalModule | null {
  return pythonTrack.modules.find((m) => m.order === order) ?? null
}

export function neighbours(lessonId: string): { prev: string | null; next: string | null } {
  const allIds = pythonTrack.modules.flatMap((m) => m.lessonIds)
  const idx = allIds.indexOf(lessonId)
  if (idx === -1) return { prev: null, next: null }
  return {
    prev: idx > 0 ? allIds[idx - 1] : null,
    next: idx < allIds.length - 1 ? allIds[idx + 1] : null,
  }
}

export function totalLessonCount(): number {
  return pythonTrack.modules.reduce((sum, m) => sum + m.lessonIds.length, 0)
}

export function flattenedLessonIds(): string[] {
  return pythonTrack.modules.flatMap((m) => m.lessonIds)
}
