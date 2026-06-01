"use client"

import { useEffect, useState } from "react"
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
import LessonMobileNav from "@/features/lessons/components/LessonMobileNav"
import LessonHero from "@/features/lessons/components/LessonHero"
import LessonBlockRenderer from "@/features/lessons/components/LessonBlockRenderer"
import QuizBlock from "@/features/lessons/components/blocks/QuizBlock"
import LessonCompletion from "@/features/lessons/components/LessonCompletion"
import { useBreakpoint } from "@/shared/lib/useBreakpoint"

interface Props {
  data: LessonPageData
}

export default function LessonPageContent({ data }: Props) {
  const router = useRouter()
  const { isMobile, isMobileOrTablet } = useBreakpoint()
  const lesson = data?.lesson
  const blocks: LessonBlock[] = lesson?.blocks ?? []
  const hasQuiz = blocks.some((b) => b.type === "quiz")

  // Lesson is "passed" already if it was completed before, OR if it has no quiz to gate on.
  // useState initializer reads `data` once at mount; the guard below protects subsequent renders.
  const [quizPassed, setQuizPassed] = useState<boolean>(
    () => Boolean(lesson?.isCompleted) || !hasQuiz,
  )
  const [completionResult, setCompletionResult] = useState<LessonCompleteResponse | null>(null)

  // Auto-trigger the backend completion as soon as the user "passes" the
  // lesson — either by passing the quiz or by opening a quiz-less lesson.
  // This collapses the previous two-step flow ("REWARD" → click → "XP
  // EARNED" → click) into a single completion screen.
  useEffect(() => {
    if (!quizPassed) return
    if (!lesson) return
    if (lesson.isCompleted) return // Revisit — no XP to award.
    if (completionResult) return

    let cancelled = false
    completeLesson(lesson.id)
      .then((result) => {
        if (!cancelled) setCompletionResult(result)
      })
      .catch(() => {
        if (cancelled) return
        // Optimistic fallback so the user can still progress visually if
        // the API call fails.
        setCompletionResult({
          xpEarned: lesson.xpReward,
          totalXp: lesson.xpReward,
          level: 1,
          leveledUp: false,
          streak: 1,
        })
      })
    return () => {
      cancelled = true
    }
  }, [quizPassed, lesson, completionResult])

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

  // Single CTA destination. Used directly by the completion card.
  const continueHref = data.nextLesson
    ? `/lessons/${data.nextLesson.id}`
    : "/track/python"

  // The reward request is in flight when the user has just passed the lesson
  // but the backend hasn't responded yet. Already-completed lessons skip the
  // request, so they're never "loading".
  const isLoadingReward =
    quizPassed && !lesson.isCompleted && completionResult === null

  return (
    <div
      style={{
        display: "grid",
        // `minmax(0, 1fr)` so the main column can shrink below min-content
        // (CodeBlock + lesson hero would otherwise push it past viewport).
        // On mobile/tablet the sidebar collapses to the drawer and the grid
        // becomes single-column; height becomes natural so the sticky mobile
        // top bar coexists with the document scroll instead of nesting
        // inside an overflow-scrolling container.
        gridTemplateColumns: isMobileOrTablet
          ? "minmax(0, 1fr)"
          : "280px minmax(0, 1fr)",
        height: isMobileOrTablet ? "auto" : "100vh",
        minHeight: isMobileOrTablet ? "100vh" : undefined,
        overflow: isMobileOrTablet ? "visible" : "hidden",
        background: "#FAFAF7",
        color: "#0B0B0F",
      }}
    >
      <LessonSidebar data={data} />
      <LessonMobileNav data={data} lesson={lesson} />

      <main
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          minWidth: 0,
          maxWidth: "100%",
          overflow: isMobileOrTablet ? "visible" : "hidden",
        }}
      >
        {/* Desktop top bar (back link + lesson title + reward). Hidden on
            mobile/tablet — LessonMobileNav already shows back + title + XP. */}
        {!isMobileOrTablet && <LessonTopBar lesson={lesson} />}

        {/* Scroll outer — only an overflow container on desktop where the
            sidebar's fixed 100vh forces inner scroll; on mobile the page
            scrolls naturally. */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: isMobileOrTablet ? "visible" : "auto",
          }}
        >
          {/* Scroll inner */}
          <div
            style={{
              maxWidth: 760,
              margin: "0 auto",
              padding: isMobile
                ? "20px 16px 48px"
                : isMobileOrTablet
                ? "28px 24px 56px"
                : "32px 32px 64px",
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? 16 : 20,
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
                alreadyCompleted={lesson.isCompleted}
                loading={isLoadingReward}
                result={completionResult}
                continueHref={continueHref}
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
