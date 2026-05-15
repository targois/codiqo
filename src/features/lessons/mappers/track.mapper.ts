import type {
  BackendLessonCompleteDTO,
  BackendTrackDTO,
  BackendTrackLessonDTO,
  BackendTrackModuleDTO,
} from "@/features/lessons/types/backend.types"
import type {
  LessonCompleteResponse,
  LessonMeta,
  ModuleSection,
  TrackData,
} from "@/features/lessons/types/frontend.types"

function mapTrackLesson(dto: BackendTrackLessonDTO): LessonMeta {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    difficulty: dto.difficulty,
    estimatedMinutes: dto.estimatedMinutes,
    xpReward: dto.xpReward,
    moduleId: dto.moduleId,
    order: dto.order,
    isCompleted: dto.isCompleted,
    isLocked: dto.isLocked,
  }
}

function mapTrackModule(dto: BackendTrackModuleDTO): ModuleSection {
  return {
    id: dto.id,
    title: dto.title,
    level: dto.level,
    order: dto.order,
    lessons: dto.lessons.map(mapTrackLesson),
  }
}

export function mapTrackData(dto: BackendTrackDTO): TrackData {
  return {
    language: dto.language,
    modules: dto.modules.map(mapTrackModule),
    totalLessons: dto.totalLessons,
    completedLessons: dto.completedLessons,
    progressPercent: dto.progressPercent,
    currentLessonId: dto.currentLessonId,
  }
}

// Backend does not return `leveledUp`; derive it from the XP totals.
export function mapLessonCompleteResponse(
  dto: BackendLessonCompleteDTO,
): LessonCompleteResponse {
  const previousXp = dto.totalXp - dto.earnedXp
  const previousLevel = Math.floor(previousXp / 100) + 1
  return {
    xpEarned: dto.earnedXp,
    totalXp: dto.totalXp,
    level: dto.level,
    leveledUp: dto.level > previousLevel,
    streak: dto.streak,
  }
}
