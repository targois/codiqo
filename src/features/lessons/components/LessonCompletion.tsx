"use client"

import Link from "next/link"
import type { LessonCompleteResponse } from "@/features/lessons/types"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  xpReward: number
  lessonTitle: string
  nextLesson: { id: string; title: string } | null
  alreadyCompleted: boolean
  onComplete: () => void
  completing: boolean
  result: LessonCompleteResponse | null
}

export default function LessonCompletion({
  xpReward,
  nextLesson,
  alreadyCompleted,
  onComplete,
  completing,
  result,
}: Props) {
  // Case 1: Already completed before this session
  if (alreadyCompleted && !result) {
    return (
      <div style={cardStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: "#9CA3AF", display: "block" }} />
          <span style={{ ...MONO, fontSize: 10.5, color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em" }}>
            ALREADY COMPLETED
          </span>
        </div>
        <p style={{ margin: "0 0 24px", fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>
          You&apos;ve already completed this lesson. Great work!
        </p>
        {nextLesson ? (
          <Link
            href={`/lessons/${nextLesson.id}`}
            style={primaryButtonStyle}
          >
            Continue → {nextLesson.title}
          </Link>
        ) : (
          <Link href="/track/python" style={primaryButtonStyle}>
            Back to track
          </Link>
        )}
      </div>
    )
  }

  // Case 2: Result returned from API
  if (result) {
    return (
      <div style={cardStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: "#22C55E", display: "block" }} />
          <span style={{ ...MONO, fontSize: 10.5, color: "#BEF264", letterSpacing: "0.08em" }}>
            XP EARNED
          </span>
        </div>

        {/* XP amount */}
        <div style={{
          ...MONO,
          fontSize: 52,
          fontWeight: 700,
          color: "#BEF264",
          lineHeight: 1,
          marginBottom: 8,
        }}>
          +{result.xpEarned}
          <span style={{ fontSize: 20, marginLeft: 6, color: "rgba(190,242,100,0.6)" }}>XP</span>
        </div>

        {/* Level up pill */}
        {result.leveledUp && (
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            marginBottom: 20,
            padding: "6px 14px",
            background: "rgba(190,242,100,0.15)",
            border: "1px solid rgba(190,242,100,0.25)",
            borderRadius: 999,
            ...MONO,
            fontSize: 12,
            color: "#BEF264",
          }}>
            ⬆ Level {result.level} unlocked!
          </div>
        )}

        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "20px 0" }} />

        {nextLesson ? (
          <Link
            href={`/lessons/${nextLesson.id}`}
            style={primaryButtonStyle}
          >
            Continue → {nextLesson.title}
          </Link>
        ) : (
          <Link href="/track/python" style={primaryButtonStyle}>
            Back to track
          </Link>
        )}
      </div>
    )
  }

  // Case 3: Waiting for user to finalize (quiz just passed)
  return (
    <div style={cardStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: "#22C55E", display: "block", flexShrink: 0 }} />
        <span style={{ ...MONO, fontSize: 10.5, color: "#BEF264", letterSpacing: "0.08em" }}>
          LESSON COMPLETE
        </span>
      </div>

      <div style={{ fontSize: 32, fontWeight: 600, color: "#fff", marginBottom: 12, letterSpacing: "-0.02em" }}>
        Well done.
      </div>

      {/* XP badge */}
      <div style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 18px",
        background: "rgba(190,242,100,0.12)",
        border: "1px solid rgba(190,242,100,0.2)",
        borderRadius: 14,
        marginBottom: 28,
      }}>
        <span style={{ ...MONO, fontSize: 28, fontWeight: 700, color: "#BEF264", lineHeight: 1 }}>
          +{xpReward}
        </span>
        <span style={{ ...MONO, fontSize: 13, color: "rgba(190,242,100,0.7)" }}>XP</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <button
          onClick={onComplete}
          disabled={completing}
          style={{
            height: 46,
            padding: "0 24px",
            borderRadius: 12,
            border: "none",
            background: completing ? "rgba(79,70,229,0.5)" : "#4F46E5",
            color: "#fff",
            fontSize: 15,
            fontWeight: 600,
            fontFamily: "inherit",
            cursor: completing ? "not-allowed" : "pointer",
            transition: "background 0.12s",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          {completing ? (
            <>
              <span style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                border: "2px solid rgba(255,255,255,0.3)",
                borderTopColor: "#fff",
                animation: "spin 0.7s linear infinite",
                display: "inline-block",
              }} />
              Saving…
            </>
          ) : (
            "Complete & Continue"
          )}
        </button>

        <button
          onClick={() => {}}
          style={{
            height: 46,
            padding: "0 20px",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.1)",
            background: "transparent",
            color: "rgba(255,255,255,0.45)",
            fontSize: 14,
            fontFamily: "inherit",
            cursor: "pointer",
          }}
        >
          Or review this lesson
        </button>
      </div>
    </div>
  )
}

const cardStyle: React.CSSProperties = {
  background: "#0B0B0F",
  backgroundImage:
    "radial-gradient(700px 400px at 110% 110%, rgba(79,70,229,0.35), transparent 60%), radial-gradient(500px 300px at -5% 110%, rgba(190,242,100,0.07), transparent 60%)",
  borderRadius: 24,
  padding: "32px 36px",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
}

const primaryButtonStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  height: 46,
  padding: "0 24px",
  borderRadius: 12,
  background: "#4F46E5",
  color: "#fff",
  fontSize: 15,
  fontWeight: 600,
  textDecoration: "none",
  fontFamily: "inherit",
}
