export type DifficultyLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED"

// ─── Block types ─────────────────────────────────────────
export interface TheoryBlock {
  type: "theory"
  content: string
}
export interface AnalogyBlock {
  type: "analogy"
  content: string
}
export interface CodeBlock {
  type: "code"
  language: "python"
  filename: string
  code: string
}
export interface ExplanationLine {
  marker: string  // e.g. "Line 1:", "Lines 2–3:"
  text: string
}
export interface ExplanationBlock {
  type: "explanation"
  lines: ExplanationLine[]
}
export interface MistakeBlock {
  type: "mistake"
  content: string
}
export type QuizOptionId = "A" | "B" | "C" | "D"
export interface QuizOption {
  id: QuizOptionId
  label: string
}
export interface QuizBlock {
  type: "quiz"
  question: string
  code?: string   // optional code shown with the question
  options: QuizOption[]
  correctId: QuizOptionId
  explanation: string
}
export type LessonBlock =
  | TheoryBlock
  | AnalogyBlock
  | CodeBlock
  | ExplanationBlock
  | MistakeBlock
  | QuizBlock

// ─── Lesson / Module metadata ─────────────────────────────
export interface LessonMeta {
  id: string
  title: string
  description: string
  difficulty: DifficultyLevel
  estimatedMinutes: number
  xpReward: number
  moduleId: string
  order: number
  isCompleted: boolean
  isLocked: boolean
}
export interface LessonContent extends LessonMeta {
  blocks: LessonBlock[]
}
export interface ModuleSection {
  id: string
  title: string
  level: DifficultyLevel
  order: number
  lessons: LessonMeta[]
}
export interface LessonSummary {
  id: string
  title: string
}
export interface LessonPageModule {
  id: string
  title: string
  level: DifficultyLevel
}

// ─── Page data (from API, post-mapping) ───────────────────
export interface LessonPageData {
  lesson: LessonContent
  prevLesson: LessonSummary | null
  nextLesson: LessonSummary | null
  module: LessonPageModule
  modules: ModuleSection[]
}
export interface LessonCompleteResponse {
  xpEarned: number
  totalXp: number
  level: number
  leveledUp: boolean
  streak: number
}
export interface TrackData {
  language: string
  modules: ModuleSection[]
  totalLessons: number
  completedLessons: number
  progressPercent: number
  currentLessonId: string | null
}
