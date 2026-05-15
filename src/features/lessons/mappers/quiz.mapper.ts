import type { BackendQuizQuestionDTO } from "@/features/lessons/types/backend.types"
import type {
  QuizBlock,
  QuizOption,
  QuizOptionId,
} from "@/features/lessons/types/frontend.types"

const QUIZ_OPTION_IDS = ["A", "B", "C", "D"] as const
const MAX_QUIZ_OPTIONS = QUIZ_OPTION_IDS.length

function toQuizOptionId(index: number): QuizOptionId | null {
  return QUIZ_OPTION_IDS[index] ?? null
}

// The renderer's QuizBlock supports a single A–D question. Backend may carry
// more than 4 answers per question; we truncate to the first MAX_QUIZ_OPTIONS
// and require the correct answer to be among them — surfacing backend bugs
// instead of silently falling back to the wrong option.
export function mapQuizQuestionToBlock(dto: BackendQuizQuestionDTO): QuizBlock {
  const answers = dto.answers.slice(0, MAX_QUIZ_OPTIONS)

  const options: QuizOption[] = answers.map((answer, index) => {
    const id = toQuizOptionId(index)
    if (id === null) {
      throw new Error(
        `Quiz "${dto.question}" produced an out-of-range option at index ${index}.`,
      )
    }
    return { id, label: answer.text }
  })

  const correctIndex = answers.findIndex((a) => a.isCorrect)
  const correctId = toQuizOptionId(correctIndex)
  if (correctId === null) {
    throw new Error(
      `Quiz "${dto.question}" has no correct answer in the first ${MAX_QUIZ_OPTIONS} options.`,
    )
  }

  return {
    type: "quiz",
    question: dto.question,
    options,
    correctId,
    explanation: "",
  }
}
