import Link from "next/link"
import type { DifficultyLevel, TrackData } from "@/features/lessons/types"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  data: TrackData
}

const LEVEL_STYLES: Record<DifficultyLevel, { bg: string; color: string }> = {
  BEGINNER:     { bg: "rgba(34,197,94,0.1)",  color: "#15803D" },
  INTERMEDIATE: { bg: "rgba(251,191,36,0.1)", color: "#92400E" },
  ADVANCED:     { bg: "rgba(239,68,68,0.08)", color: "#DC2626" },
}

export default function TrackPageContent({ data }: Props) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#FAFAF7",
      color: "#0B0B0F",
    }}>
      <div style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "40px 48px",
        display: "flex",
        flexDirection: "column",
        gap: 32,
      }}>

        {/* Header section */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Breadcrumb */}
          <Link
            href="/for-you"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 13,
              color: "#6B7280",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            ← For you
          </Link>

          {/* Python badge + title row */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#3776AB",
              display: "grid",
              placeItems: "center",
              ...MONO,
              fontWeight: 700,
              fontSize: 14,
              color: "#fff",
              flexShrink: 0,
            }}>
              Py
            </span>
            <h1 style={{
              margin: 0,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.025em",
            }}>
              Python Track
            </h1>
          </div>

          {/* Progress bar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ ...MONO, fontSize: 12, color: "#6B7280" }}>
                {data.completedLessons} of {data.totalLessons} lessons
              </span>
              <span style={{ ...MONO, fontSize: 12, color: "#4F46E5", fontWeight: 600 }}>
                {data.progressPercent}%
              </span>
            </div>
            <div style={{
              height: 8,
              background: "rgba(11,11,15,0.06)",
              borderRadius: 999,
              overflow: "hidden",
            }}>
              <div style={{
                height: "100%",
                width: `${data.progressPercent}%`,
                background: "linear-gradient(90deg, #4F46E5, #6366F1)",
                borderRadius: 999,
                transition: "width 0.3s",
              }} />
            </div>
          </div>
        </div>

        {/* Continue button */}
        {data.currentLessonId && (
          <div>
            <Link
              href={`/lessons/${data.currentLessonId}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                height: 48,
                padding: "0 28px",
                borderRadius: 12,
                background: "#0B0B0F",
                color: "#fff",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                gap: 8,
              }}
            >
              Continue learning →
            </Link>
          </div>
        )}

        {/* Module cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {data.modules.map((mod) => {
            const levelStyle = LEVEL_STYLES[mod.level]
            const completedInModule = mod.lessons.filter((l) => l.isCompleted).length
            const totalInModule = mod.lessons.length
            const modProgress = totalInModule > 0 ? Math.round((completedInModule / totalInModule) * 100) : 0

            return (
              <div key={mod.id} style={{
                background: "#fff",
                border: "1px solid rgba(11,11,15,0.06)",
                borderRadius: 20,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}>
                {/* Module header */}
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{
                    ...MONO,
                    fontSize: 11,
                    padding: "3px 10px",
                    borderRadius: 999,
                    background: levelStyle.bg,
                    color: levelStyle.color,
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                    flexShrink: 0,
                  }}>
                    {mod.level}
                  </span>
                  <div>
                    <div style={{ ...MONO, fontSize: 10, color: "#9CA3AF", letterSpacing: "0.08em", marginBottom: 2 }}>
                      MODULE {mod.order}
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "#0B0B0F" }}>
                      {mod.title}
                    </div>
                  </div>
                  <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ ...MONO, fontSize: 11, color: "#9CA3AF" }}>
                      {completedInModule}/{totalInModule}
                    </span>
                  </div>
                </div>

                {/* Module progress bar */}
                <div style={{
                  height: 4,
                  background: "rgba(11,11,15,0.06)",
                  borderRadius: 999,
                  overflow: "hidden",
                }}>
                  <div style={{
                    height: "100%",
                    width: `${modProgress}%`,
                    background: "#4F46E5",
                    borderRadius: 999,
                    transition: "width 0.3s",
                  }} />
                </div>

                {/* Lesson list */}
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {mod.lessons.map((lesson) => {
                    const isActive = lesson.id === data.currentLessonId
                    const isCompleted = lesson.isCompleted
                    const isLocked = lesson.isLocked

                    const rowStyle: React.CSSProperties = {
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 14px",
                      borderRadius: 12,
                      textDecoration: "none",
                      fontSize: 14,
                      color: isLocked ? "#9CA3AF" : isCompleted ? "#52525B" : "#0B0B0F",
                      fontWeight: isActive ? 600 : isCompleted ? 400 : 500,
                      opacity: isLocked ? 0.78 : 1,
                      background: isActive
                        ? "linear-gradient(140deg, rgba(79,70,229,0.10) 0%, rgba(79,70,229,0.02) 100%)"
                        : "transparent",
                      border: isActive
                        ? "1px solid rgba(79,70,229,0.22)"
                        : "1px solid transparent",
                      boxShadow: isActive
                        ? "0 0 0 4px rgba(79,70,229,0.04), 0 4px 14px -8px rgba(79,70,229,0.35)"
                        : "none",
                      cursor: isLocked ? "default" : "pointer",
                      transition: "background 0.12s, border-color 0.12s",
                      textDecorationLine: isCompleted ? "line-through" : "none",
                      textDecorationColor: isCompleted ? "rgba(11,11,15,0.18)" : undefined,
                    }

                    const statusIcon = isCompleted ? (
                      <span style={{
                        width: 24,
                        height: 24,
                        borderRadius: 999,
                        background: "#0B0B0F",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                    ) : isLocked ? (
                      <span style={{
                        width: 24,
                        height: 24,
                        borderRadius: 999,
                        background: "#fff",
                        border: "1px dashed rgba(11,11,15,0.18)",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(11,11,15,0.45)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="4" y="11" width="16" height="10" rx="2" ry="2" />
                          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                        </svg>
                      </span>
                    ) : isActive ? (
                      <span style={{
                        position: "relative",
                        width: 24,
                        height: 24,
                        borderRadius: 999,
                        background: "#4F46E5",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                        boxShadow: "0 0 0 4px rgba(79,70,229,0.18)",
                      }}>
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="1" strokeLinejoin="round">
                          <polygon points="6 4 20 12 6 20" />
                        </svg>
                      </span>
                    ) : (
                      <span style={{
                        width: 24,
                        height: 24,
                        borderRadius: 999,
                        border: "1.5px solid rgba(11,11,15,0.14)",
                        background: "#fff",
                        display: "block",
                        flexShrink: 0,
                      }} />
                    )

                    const meta = (
                      <span style={{
                        ...MONO,
                        fontSize: 11,
                        color: isLocked ? "#C8C8CE" : "#9CA3AF",
                        marginLeft: "auto",
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                      }}>
                        {lesson.estimatedMinutes}m · +{lesson.xpReward} XP
                      </span>
                    )

                    const continueLabel = isActive && (
                      <span style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        ...MONO,
                        fontSize: 11,
                        color: "#4F46E5",
                        fontWeight: 600,
                        background: "#fff",
                        border: "1px solid rgba(79,70,229,0.25)",
                        padding: "3px 8px",
                        borderRadius: 999,
                        flexShrink: 0,
                      }}>
                        <span style={{
                          width: 6,
                          height: 6,
                          borderRadius: 999,
                          background: "#4F46E5",
                          boxShadow: "0 0 0 3px rgba(79,70,229,0.2)",
                        }} />
                        Now
                      </span>
                    )

                    const lockedLabel = isLocked && (
                      <span style={{
                        ...MONO,
                        fontSize: 10,
                        color: "#9CA3AF",
                        background: "rgba(11,11,15,0.04)",
                        padding: "2px 7px",
                        borderRadius: 5,
                        letterSpacing: "0.05em",
                        flexShrink: 0,
                      }}>
                        LOCKED
                      </span>
                    )

                    const inner = (
                      <>
                        {statusIcon}
                        <span style={{
                          flex: 1,
                          minWidth: 0,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}>
                          {lesson.title}
                        </span>
                        {continueLabel}
                        {lockedLabel}
                        {meta}
                      </>
                    )

                    if (isLocked) {
                      return (
                        <div key={lesson.id} style={rowStyle} title="Complete the previous lesson to unlock">
                          {inner}
                        </div>
                      )
                    }

                    return (
                      <Link key={lesson.id} href={`/lessons/${lesson.id}`} style={rowStyle}>
                        {inner}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
