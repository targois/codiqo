"use client"

import type { DifficultyLevel, LessonContent } from "@/features/lessons/types"
import { useBreakpoint } from "@/shared/lib/useBreakpoint"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

const DIFFICULTY_STYLES: Record<DifficultyLevel, { bg: string; color: string }> = {
  BEGINNER:     { bg: "rgba(34,197,94,0.15)",  color: "#16A34A" },
  INTERMEDIATE: { bg: "rgba(251,191,36,0.15)", color: "#92400E" },
  ADVANCED:     { bg: "rgba(239,68,68,0.12)",  color: "#DC2626" },
}

interface Props {
  lesson: LessonContent
  module: { id: string; title: string; level: DifficultyLevel }
  moduleOrder: number
}

export default function LessonHero({ lesson, module, moduleOrder }: Props) {
  const { isMobile } = useBreakpoint()
  const diffStyle = DIFFICULTY_STYLES[lesson.difficulty]

  return (
    <div style={{
      background: "#0B0B0F",
      backgroundImage:
        "radial-gradient(900px 500px at 110% 120%, rgba(79,70,229,0.5), transparent 60%), radial-gradient(600px 400px at -5% -5%, rgba(190,242,100,0.08), transparent 60%)",
      borderRadius: isMobile ? 20 : 24,
      padding: isMobile ? "22px 22px" : "32px 36px",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      gap: isMobile ? 12 : 16,
      // Long titles like "Logical Operators: and, or, not" would otherwise
      // wrap one character per line at 375px because the hero grid track
      // was previously expanded by the sidebar. Even after the layout fix,
      // long unbroken titles need an explicit break hint.
      overflow: "hidden",
    }}>
      {/* Breadcrumb */}
      <div style={{ ...MONO, fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em" }}>
        MODULE {moduleOrder} · {module.title}
      </div>

      {/* Title — scale down on mobile but stay strong. `wordBreak: normal`
          keeps it from breaking inside words; `overflowWrap: break-word`
          allows wrapping at spaces. */}
      <h1 style={{
        margin: 0,
        fontSize: isMobile ? 26 : 38,
        fontWeight: 600,
        letterSpacing: "-0.03em",
        lineHeight: 1.12,
        color: "#fff",
        wordBreak: "normal",
        overflowWrap: "break-word",
      }}>
        {lesson.title}
      </h1>

      {/* Pills row */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
        <span style={{
          ...MONO,
          fontSize: 11,
          fontWeight: 500,
          padding: "4px 12px",
          borderRadius: 999,
          background: diffStyle.bg,
          color: diffStyle.color,
          letterSpacing: "0.04em",
        }}>
          {lesson.difficulty}
        </span>

        <span style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          ...MONO,
          fontSize: 11,
          padding: "4px 12px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.08)",
          color: "rgba(255,255,255,0.65)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}>
          <ClockIcon />
          {lesson.estimatedMinutes} min
        </span>

        <span style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          ...MONO,
          fontSize: 11,
          padding: "4px 12px",
          borderRadius: 999,
          background: "rgba(190,242,100,0.12)",
          color: "#BEF264",
          border: "1px solid rgba(190,242,100,0.15)",
        }}>
          <StarIcon />
          +{lesson.xpReward} XP
        </span>
      </div>
    </div>
  )
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}
