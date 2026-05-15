"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type {
  LessonBlock,
  LessonCompleteResponse,
  LessonPageData,
  QuizBlock as QuizBlockType,
} from "@/features/lessons/types"
import { completeLesson } from "@/features/lessons/api/lessonsApi"
import LessonSidebar from "@/features/lessons/components/LessonSidebar"
import LessonTopBar from "@/features/lessons/components/LessonTopBar"
import LessonHero from "@/features/lessons/components/LessonHero"
import LessonBlockRenderer from "@/features/lessons/components/LessonBlockRenderer"
import QuizBlock from "@/features/lessons/components/blocks/QuizBlock"
import LessonCompletion from "@/features/lessons/components/LessonCompletion"

interface Props {
  data: LessonPageData
}

export default function LessonPageContent({ data }: Props) {
  const router = useRouter()
  const lesson = data?.lesson
  const blocks: LessonBlock[] = lesson?.blocks ?? []
  const hasQuiz = blocks.some((b) => b.type === "quiz")

  // Lesson is "passed" already if it was completed before, OR if it has no quiz to gate on.
  // useState initializer reads `data` once at mount; the guard below protects subsequent renders.
  const [quizPassed, setQuizPassed] = useState<boolean>(
    () => Boolean(lesson?.isCompleted) || !hasQuiz,
  )
  const [completing, setCompleting] = useState(false)
  const [completionResult, setCompletionResult] = useState<LessonCompleteResponse | null>(null)

  // Defensive guard — should not trigger when the API adapter returns a valid shape,
  // but protects against malformed responses without crashing the page.
  if (!lesson) {
    return (
      <div style={fallbackStyle}>
        <p style={{ fontSize: 14, color: "#52525B" }}>This lesson is unavailable.</p>
        <button onClick={() => router.push("/for-you")} style={backButtonStyle}>
          Back to dashboard
        </button>
      </div>
    )
  }

  const nonQuizBlocks = blocks.filter(
    (b): b is Exclude<LessonBlock, QuizBlockType> => b.type !== "quiz",
  )
  const quizBlock = blocks.find((b): b is QuizBlockType => b.type === "quiz")

  const moduleInList = data.modules.find((m) => m.id === data.module.id)
  const moduleOrder = moduleInList?.order ?? 1

  function handleQuizPass() {
    setQuizPassed(true)
  }

  async function handleComplete() {
    if (lesson!.isCompleted) {
      if (data.nextLesson) {
        router.push(`/lessons/${data.nextLesson.id}`)
      } else {
        router.push("/track/python")
      }
      return
    }

    setCompleting(true)
    try {
      const result = await completeLesson(lesson!.id)
      setCompletionResult(result)
    } catch {
      // Optimistic fallback so the user can still progress visually if the API call fails.
      setCompletionResult({
        xpEarned: lesson!.xpReward,
        totalXp: lesson!.xpReward,
        level: 1,
        leveledUp: false,
        streak: 1,
      })
    } finally {
      setCompleting(false)
    }
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "280px 1fr",
        height: "100vh",
        overflow: "hidden",
        background: "#FAFAF7",
        color: "#0B0B0F",
      }}
    >
      <LessonSidebar data={data} />

      <main
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <LessonTopBar lesson={lesson} />

        {/* Scroll outer */}
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
          {/* Scroll inner */}
          <div
            style={{
              maxWidth: 760,
              margin: "0 auto",
              padding: "32px 32px 64px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <LessonHero lesson={lesson} module={data.module} moduleOrder={moduleOrder} />

            {/* Non-quiz blocks */}
            {nonQuizBlocks.map((block, i) => (
              <LessonBlockRenderer key={i} block={block} />
            ))}

            {/* Quiz block */}
            {quizBlock && !quizPassed && (
              <QuizBlock block={quizBlock} onPass={handleQuizPass} />
            )}

            {/* Completion */}
            {quizPassed && (
              <LessonCompletion
                xpReward={lesson.xpReward}
                lessonTitle={lesson.title}
                nextLesson={data.nextLesson}
                alreadyCompleted={lesson.isCompleted}
                onComplete={handleComplete}
                completing={completing}
                result={completionResult}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

const fallbackStyle: React.CSSProperties = {
  display: "flex",
  minHeight: "100vh",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 16,
  background: "#FAFAF7",
}

const backButtonStyle: React.CSSProperties = {
  height: 40,
  padding: "0 20px",
  borderRadius: 10,
  border: "none",
  background: "#0B0B0F",
  color: "#fff",
  fontSize: 13,
  fontWeight: 500,
  cursor: "pointer",
  fontFamily: "inherit",
}
