import type {
  BackendCodeTaskDTO,
  BackendLessonDTO,
  BackendTheoryBlockDTO,
} from "@/features/lessons/types/backend.types"
import type {
  CodeBlock,
  LessonBlock,
  TheoryBlock,
} from "@/features/lessons/types/frontend.types"
import { mapQuizQuestionToBlock } from "./quiz.mapper"

const CODE_BLOCK_LANGUAGE: CodeBlock["language"] = "python"

function byOrder<T extends { order: number }>(a: T, b: T): number {
  return a.order - b.order
}

export function mapTheoryBlock(dto: BackendTheoryBlockDTO): TheoryBlock {
  return { type: "theory", content: dto.content }
}

export function mapCodeTaskToBlock(dto: BackendCodeTaskDTO): CodeBlock {
  return {
    type: "code",
    language: CODE_BLOCK_LANGUAGE,
    filename: `task-${dto.order}.py`,
    code: dto.starterCode,
  }
}

// The renderer assumes a single gated quiz at the end of a lesson; if the
// backend ships multiple quizQuestions, only the first (by `order`) is used.
export function buildLessonBlocks(dto: BackendLessonDTO): LessonBlock[] {
  const blocks: LessonBlock[] = []

  blocks.push(...[...dto.theoryBlocks].sort(byOrder).map(mapTheoryBlock))
  blocks.push(...[...dto.codeTasks].sort(byOrder).map(mapCodeTaskToBlock))

  const firstQuestion = [...dto.quizQuestions].sort(byOrder)[0]
  if (firstQuestion) {
    blocks.push(mapQuizQuestionToBlock(firstQuestion))
  }

  return blocks
}
