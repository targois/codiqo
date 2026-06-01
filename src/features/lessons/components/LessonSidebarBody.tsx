"use client"

import Link from "next/link"
import type { LessonPageData } from "@/features/lessons/types"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  data: LessonPageData
}

// Inner content of the lesson navigation. Rendered by both the desktop
// `LessonSidebar` (border-right aside) and the mobile drawer
// (`LessonMobileNav` → `MobileSidebar`). Pure presentation — nav links
// auto-close the parent drawer on route change via the `usePathname` effect
// inside `MobileSidebar`.
export default function LessonSidebarBody({ data }: Props) {
  const activeLessonId = data.lesson.id

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        gap: 18,
        padding: "20px 16px",
        overflowY: "auto",
      }}
    >
      {/* Brand */}
      <Link
        href="/for-you"
        style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 8px", textDecoration: "none" }}
      >
        <span style={{ ...MONO, fontSize: 20, fontWeight: 600 }}>
          <span style={{ color: "#4F46E5" }}>{"{"}</span>
          <span style={{ color: "#BEF264" }}>c</span>
          <span style={{ color: "#4F46E5" }}>{"}"}</span>
        </span>
        <span style={{ ...MONO, fontSize: 15, color: "#0B0B0F" }}>Codiqo</span>
      </Link>

      {/* Back link */}
      <Link
        href="/track/python"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "0 8px",
          minHeight: "var(--tap-target)",
          fontSize: 13,
          color: "#52525B",
          textDecoration: "none",
          fontWeight: 500,
        }}
      >
        ← Track overview
      </Link>

      {/* Divider */}
      <div style={{ height: 1, background: "rgba(11,11,15,0.06)", margin: "0 8px" }} />

      {/* Module list */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {data.modules.map((mod) => (
          <div key={mod.id}>
            {/* Module header */}
            <div style={{ padding: "0 8px 8px" }}>
              <div style={{ ...MONO, fontSize: 9.5, color: "#9CA3AF", letterSpacing: "0.09em", marginBottom: 2 }}>
                MODULE {mod.order}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#27272A", lineHeight: 1.3 }}>
                {mod.title}
              </div>
            </div>

            {/* Lesson rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {mod.lessons.map((lesson) => {
                const isActive = lesson.id === activeLessonId
                const isCompleted = lesson.isCompleted
                const isLocked = lesson.isLocked

                const rowStyle: React.CSSProperties = {
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  // Touch-comfortable row height across devices.
                  minHeight: "var(--tap-target)",
                  padding: "8px 10px",
                  borderRadius: 10,
                  textDecoration: "none",
                  fontSize: 13,
                  lineHeight: 1.35,
                  cursor: isLocked ? "default" : "pointer",
                  opacity: isLocked ? 0.45 : 1,
                  background: isActive ? "rgba(79,70,229,0.08)" : "transparent",
                  border: isActive ? "1px solid rgba(79,70,229,0.16)" : "1px solid transparent",
                  color: isActive ? "#4F46E5" : isCompleted ? "#52525B" : "#27272A",
                  fontWeight: isActive ? 500 : 400,
                  transition: "background 0.1s",
                }

                const statusIcon = isCompleted ? (
                  <span style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    background: "#0B0B0F",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                ) : isLocked ? (
                  <span style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    background: "rgba(11,11,15,0.06)",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}>
                    <LockIcon />
                  </span>
                ) : isActive ? (
                  <span style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    background: "#4F46E5",
                    display: "block",
                    flexShrink: 0,
                  }} />
                ) : (
                  <span style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    border: "1.5px solid rgba(11,11,15,0.15)",
                    display: "block",
                    flexShrink: 0,
                  }} />
                )

                const inner = (
                  <>
                    {statusIcon}
                    <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {lesson.title}
                    </span>
                    {isCompleted && (
                      <span style={{ ...MONO, fontSize: 10, color: "#9CA3AF", flexShrink: 0 }}>✓</span>
                    )}
                  </>
                )

                if (isLocked) {
                  return (
                    <div key={lesson.id} style={rowStyle}>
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
        ))}
      </div>
    </div>
  )
}

function LockIcon() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="rgba(11,11,15,0.4)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}
