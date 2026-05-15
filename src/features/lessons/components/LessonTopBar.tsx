import Link from "next/link"
import type { LessonContent } from "@/features/lessons/types"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  lesson: LessonContent
}

export default function LessonTopBar({ lesson }: Props) {
  return (
    <div style={{
      height: 52,
      display: "flex",
      alignItems: "center",
      padding: "0 24px",
      background: "rgba(250,250,247,0.85)",
      backdropFilter: "blur(8px)",
      borderBottom: "1px solid rgba(11,11,15,0.06)",
      flexShrink: 0,
      gap: 16,
    }}>
      {/* Back link */}
      <Link
        href="/track/python"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 13,
          color: "#52525B",
          textDecoration: "none",
          flexShrink: 0,
          fontWeight: 500,
        }}
      >
        ← Back to track
      </Link>

      {/* Divider */}
      <div style={{ width: 1, height: 16, background: "rgba(11,11,15,0.1)", flexShrink: 0 }} />

      {/* Lesson title — center, truncated */}
      <div style={{
        flex: 1,
        fontSize: 14,
        fontWeight: 500,
        color: "#0B0B0F",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
      }}>
        {lesson.title}
      </div>

      {/* Time + XP pill */}
      <span style={{
        ...MONO,
        fontSize: 11,
        color: "#6B7280",
        background: "rgba(11,11,15,0.05)",
        border: "1px solid rgba(11,11,15,0.07)",
        borderRadius: 999,
        padding: "3px 10px",
        whiteSpace: "nowrap",
        flexShrink: 0,
      }}>
        {lesson.estimatedMinutes} min · +{lesson.xpReward} XP
      </span>
    </div>
  )
}
