import { isAxiosError } from "axios"
import apiClient from "@/shared/api/client"
import type {
  LessonCompleteResponse,
  LessonPageData,
  TrackData,
} from "@/features/lessons/types"
import {
  buildLessonPageData,
  buildTrackData,
} from "@/content/python/loader"
import { lessonExists } from "@/content/python/lesson-registry"
import { isLessonCompleted, markLessonCompleted } from "@/shared/lib/progress"
import { emitProgressionEvent } from "@/shared/lib/progressionEvents"

// Lesson content is owned by the frontend (`@/content/python/*`). The backend
// is only consulted to record completion and award XP; if it isn't available
// yet the UI still progresses locally so the curriculum is testable end-to-end.

export async function getLessonPage(lessonId: string): Promise<LessonPageData> {
  const data = await buildLessonPageData(lessonId)
  if (!data) {
    throw new Error(`Lesson "${lessonId}" not found in local curriculum.`)
  }
  return data
}

export async function getTrackData(language: string): Promise<TrackData> {
  if (language.toLowerCase() !== "python") {
    throw new Error(`Track "${language}" is not yet available.`)
  }
  return buildTrackData()
}

interface BackendLessonCompleteDTO {
  success: boolean
  earnedXp: number
  totalXp: number
  streak: number
  level: number
}

export async function completeLesson(lessonId: string): Promise<LessonCompleteResponse> {
  if (!lessonExists(lessonId)) {
    throw new Error(`Lesson "${lessonId}" not found in local curriculum.`)
  }

  // Optimistic local progress: persist completion immediately so the dashboard
  // and sidebar reflect the new state even if the backend round-trip fails.
  const wasAlreadyCompleted = isLessonCompleted(lessonId)
  markLessonCompleted(lessonId)

  try {
    const { data } = await apiClient.post<BackendLessonCompleteDTO>(
      `/lessons/${lessonId}/complete`,
    )
    if (!wasAlreadyCompleted) {
      // Fan out: badges/mastery/recs/reviews all need to refresh now that
      // the server has recorded the completion.
      emitProgressionEvent("lesson-completed")
    }
    return mapCompletion(data, wasAlreadyCompleted)
  } catch (err) {
    // Backend may not yet support this lesson id (curriculum is now
    // frontend-owned); surface a sensible local fallback rather than blocking
    // the user. We still threw above for unknown ids, so this only covers
    // genuine network/contract issues.
    if (isAxiosError(err)) {
      return localFallbackCompletion(lessonId, wasAlreadyCompleted)
    }
    throw err
  }
}

function mapCompletion(
  dto: BackendLessonCompleteDTO,
  wasAlreadyCompleted: boolean,
): LessonCompleteResponse {
  const previousXp = dto.totalXp - dto.earnedXp
  const previousLevel = Math.floor(previousXp / 100) + 1
  return {
    xpEarned: wasAlreadyCompleted ? 0 : dto.earnedXp,
    totalXp: dto.totalXp,
    level: dto.level,
    leveledUp: dto.level > previousLevel,
    streak: dto.streak,
  }
}

function localFallbackCompletion(
  lessonId: string,
  wasAlreadyCompleted: boolean,
): LessonCompleteResponse {
  // Fallback used only when the backend is unreachable. Numbers are
  // approximate; the authoritative XP/level live on the server.
  void lessonId
  const xp = wasAlreadyCompleted ? 0 : 10
  return {
    xpEarned: xp,
    totalXp: xp,
    level: 1,
    leveledUp: false,
    streak: 1,
  }
}
