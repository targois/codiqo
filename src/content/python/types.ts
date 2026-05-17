// Local Python curriculum types. These mirror the existing renderer block
// shapes from `@/features/lessons/types` so lesson files can be authored
// inline and consumed by the renderer with no transformation step.

import type {
  DifficultyLevel,
  LessonBlock,
} from "@/features/lessons/types"

export interface LocalLesson {
  id: string
  slug: string
  title: string
  description: string
  difficulty: DifficultyLevel
  estimatedMinutes: number
  xpReward: number
  blocks: LessonBlock[]
}

export interface LocalModule {
  id: string
  title: string
  level: DifficultyLevel
  order: number
  lessonIds: string[]
}

export interface LocalTrack {
  language: string
  modules: LocalModule[]
}

export interface LessonModuleEntry {
  module: LocalModule
  index: number
}
