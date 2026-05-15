import type { LessonBlock } from "@/features/lessons/types"
import TheoryBlock from "@/features/lessons/components/blocks/TheoryBlock"
import AnalogyBlock from "@/features/lessons/components/blocks/AnalogyBlock"
import CodeBlock from "@/features/lessons/components/blocks/CodeBlock"
import ExplanationBlock from "@/features/lessons/components/blocks/ExplanationBlock"
import MistakeBlock from "@/features/lessons/components/blocks/MistakeBlock"

export default function LessonBlockRenderer({ block }: { block: Exclude<LessonBlock, { type: "quiz" }> }) {
  switch (block.type) {
    case "theory":
      return <TheoryBlock content={block.content} />
    case "analogy":
      return <AnalogyBlock content={block.content} />
    case "code":
      return <CodeBlock language={block.language} filename={block.filename} code={block.code} />
    case "explanation":
      return <ExplanationBlock lines={block.lines} />
    case "mistake":
      return <MistakeBlock content={block.content} />
    default:
      return null
  }
}
