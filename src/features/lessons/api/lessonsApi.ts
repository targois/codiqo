import apiClient from "@/shared/api/client"
import type {
  BackendLessonCompleteDTO,
  BackendLessonDTO,
  BackendTrackDTO,
} from "@/features/lessons/types/backend.types"
import type {
  LessonCompleteResponse,
  LessonPageData,
  TrackData,
} from "@/features/lessons/types"
import { mapLessonPageData } from "@/features/lessons/mappers/lesson.mapper"
import {
  mapLessonCompleteResponse,
  mapTrackData,
} from "@/features/lessons/mappers/track.mapper"

// Thin adapter: fetch DTO → pipe through mapper → return renderer model.
// Transformation logic lives in `@/features/lessons/mappers/*` — never here.

export async function getLessonPage(lessonId: string): Promise<LessonPageData> {
  const { data } = await apiClient.get<BackendLessonDTO>(`/lessons/${lessonId}`)
  return mapLessonPageData(data)
}

export async function completeLesson(lessonId: string): Promise<LessonCompleteResponse> {
  const { data } = await apiClient.post<BackendLessonCompleteDTO>(
    `/lessons/${lessonId}/complete`,
  )
  return mapLessonCompleteResponse(data)
}

export async function getTrackData(language: string): Promise<TrackData> {
  const { data } = await apiClient.get<BackendTrackDTO>(
    `/tracks/${language.toLowerCase()}`,
  )
  return mapTrackData(data)
}
