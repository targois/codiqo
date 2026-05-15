import type {
  BackendDifficulty,
  BackendLanguage,
  BackendLessonDTO,
} from "@/features/lessons/types/backend.types"
import type {
  DifficultyLevel,
  LessonContent,
  LessonMeta,
  LessonPageData,
  LessonPageModule,
  ModuleSection,
} from "@/features/lessons/types/frontend.types"
import { buildLessonBlocks } from "./lessonBlock.mapper"

// Backend has BEGINNER/BASIC/INTERMEDIATE; frontend has BEGINNER/INTERMEDIATE/ADVANCED.
// BASIC collapses into BEGINNER until the backend grows a matching tier.
export function mapBackendDifficulty(d: BackendDifficulty): DifficultyLevel {
  switch (d) {
    case "BEGINNER":
    case "BASIC":
      return "BEGINNER"
    case "INTERMEDIATE":
      return "INTERMEDIATE"
    default: {
      const exhaustive: never = d
      throw new Error(`Unhandled backend difficulty: ${String(exhaustive)}`)
    }
  }
}

export function mapBackendLanguageTitle(language: BackendLanguage): string {
  return language.replace(/_/g, " ")
}

export function mapLessonMeta(dto: BackendLessonDTO): LessonMeta {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    difficulty: mapBackendDifficulty(dto.difficulty),
    estimatedMinutes: dto.estimatedMinutes,
    xpReward: dto.xpReward,
    moduleId: dto.language,
    order: dto.order,
    isCompleted: dto.userProgress?.completed ?? false,
    isLocked: false,
  }
}

export function mapLessonContent(dto: BackendLessonDTO): LessonContent {
  return {
    ...mapLessonMeta(dto),
    blocks: buildLessonBlocks(dto),
  }
}

// The backend `/api/lessons/:id` endpoint does not (yet) return prev/next or
// the surrounding module list. We synthesise a single-lesson module so the
// renderer's sidebar/hero have valid data to mount against.
export function mapLessonPageData(dto: BackendLessonDTO): LessonPageData {
  const lesson = mapLessonContent(dto)
  const lessonAsMeta = mapLessonMeta(dto)

  const module: LessonPageModule = {
    id: lesson.moduleId,
    title: mapBackendLanguageTitle(dto.language),
    level: lesson.difficulty,
  }

  const syntheticModule: ModuleSection = {
    ...module,
    order: 1,
    lessons: [lessonAsMeta],
  }

  return {
    lesson,
    prevLesson: null,
    nextLesson: null,
    module,
    modules: [syntheticModule],
  }
}
