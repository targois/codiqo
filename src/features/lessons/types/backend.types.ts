// Raw DTOs returned by the NestJS backend (diploma-api).
//
// These types intentionally diverge from the frontend renderer models:
//   - content is split across separate arrays per block kind, each carrying
//     its own `order` field, rather than a unified discriminated `blocks[]`
//   - difficulty is BEGINNER | BASIC | INTERMEDIATE (no ADVANCED tier)
//   - quiz answers carry their own `isCorrect` flag instead of a numeric index
//   - the lesson DTO does not yet ship prev/next/module/modules — the mapper
//     synthesises a minimal valid LessonPageData
//
// Components MUST NOT import from this file. Only mappers may.

export type BackendLanguage =
  | "PYTHON"
  | "JAVASCRIPT"
  | "TYPESCRIPT"
  | "HTML_CSS"
  | "REACT"

export type BackendDifficulty = "BEGINNER" | "BASIC" | "INTERMEDIATE"

export type BackendQuestionType =
  | "SINGLE_CHOICE"
  | "MULTIPLE_CHOICE"
  | "FILL_CODE"

// ─── Theory ──────────────────────────────────────────────
export interface BackendTheoryBlockDTO {
  id: string
  type: "TEXT"
  content: string
  order: number
}

// ─── Quiz ────────────────────────────────────────────────
export interface BackendQuizAnswerDTO {
  id: string
  text: string
  isCorrect: boolean
}
export interface BackendQuizQuestionDTO {
  id: string
  question: string
  type: BackendQuestionType
  order: number
  answers: BackendQuizAnswerDTO[]
}

// ─── Code task ───────────────────────────────────────────
export interface BackendCodeTaskDTO {
  id: string
  starterCode: string
  expectedAnswer: string
  order: number
}

// ─── Progress ────────────────────────────────────────────
export interface BackendUserProgressDTO {
  completed: boolean
  progressPercent: number
}

// ─── Lesson (GET /api/lessons/:id) ───────────────────────
export interface BackendLessonDTO {
  id: string
  title: string
  description: string
  language: BackendLanguage
  difficulty: BackendDifficulty
  estimatedMinutes: number
  xpReward: number
  order: number
  isPublished: boolean
  theoryBlocks: BackendTheoryBlockDTO[]
  quizQuestions: BackendQuizQuestionDTO[]
  codeTasks: BackendCodeTaskDTO[]
  userProgress: BackendUserProgressDTO
}

// ─── Lesson completion (POST /api/lessons/:id/complete) ──
export interface BackendLessonCompleteDTO {
  success: boolean
  earnedXp: number
  totalXp: number
  streak: number
  level: number
}

// ─── Track (GET /api/tracks/:language) ───────────────────
// Backend has not yet finalised this contract — the DTO mirrors the frontend
// model so the mapper layer is in place when the endpoint ships.
export interface BackendTrackLessonDTO {
  id: string
  title: string
  description: string
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED"
  estimatedMinutes: number
  xpReward: number
  moduleId: string
  order: number
  isCompleted: boolean
  isLocked: boolean
}
export interface BackendTrackModuleDTO {
  id: string
  title: string
  level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED"
  order: number
  lessons: BackendTrackLessonDTO[]
}
export interface BackendTrackDTO {
  language: string
  modules: BackendTrackModuleDTO[]
  totalLessons: number
  completedLessons: number
  progressPercent: number
  currentLessonId: string | null
}
