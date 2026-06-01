"use client"

import Link from "next/link"
import { useState } from "react"
import { ChevronLeft, Menu } from "lucide-react"
import type { LessonContent, LessonPageData } from "@/features/lessons/types"
import MobileSidebar from "@/shared/ui/mobile/MobileSidebar"
import LessonSidebarBody from "./LessonSidebarBody"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  data: LessonPageData
  lesson: LessonContent
}

// Mobile-only navigation shell for /lessons/:id. Hidden at `md` and above —
// desktop uses `LessonSidebar` + `LessonTopBar`. Owns drawer state. The
// drawer auto-closes on route change (see `MobileSidebar`), so lesson links
// inside the drawer don't need their own onClick wiring.
//
// Layout: hamburger | (back-to-track on tap) lesson title | XP/time pill.
export default function LessonMobileNav({ data, lesson }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header
        className="flex md:hidden"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          alignItems: "center",
          gap: 8,
          paddingTop: "max(10px, var(--safe-top))",
          paddingBottom: 10,
          paddingLeft: "max(12px, var(--safe-left))",
          paddingRight: "max(12px, var(--safe-right))",
          background: "rgba(250,250,247,0.92)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(11,11,15,0.06)",
        }}
      >
        <button
          type="button"
          aria-label="Open lesson navigation"
          onClick={() => setOpen(true)}
          style={iconButtonStyle}
        >
          <Menu size={20} strokeWidth={1.9} />
        </button>

        {/* Back to track — uses a chevron-only button at narrow widths so the
            lesson title gets the most room. The drawer's own "Track overview"
            link does the long-form navigation. */}
        <Link
          href="/track/python"
          aria-label="Back to track"
          style={{
            ...iconButtonStyle,
            background: "transparent",
            border: "none",
            color: "#52525B",
            textDecoration: "none",
          }}
        >
          <ChevronLeft size={20} strokeWidth={1.9} />
        </Link>

        {/* Lesson title — single-line, truncated to keep the bar a fixed height. */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            fontSize: 14,
            fontWeight: 500,
            color: "#0B0B0F",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {lesson.title}
        </div>

        {/* Compact reward pill — drops the time component on small screens to
            stay one line; the hero still shows both. */}
        <span
          style={{
            ...MONO,
            fontSize: 11,
            color: "#6B7280",
            background: "rgba(11,11,15,0.05)",
            border: "1px solid rgba(11,11,15,0.07)",
            borderRadius: 999,
            padding: "3px 10px",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          +{lesson.xpReward} XP
        </span>
      </header>

      <MobileSidebar open={open} onClose={() => setOpen(false)}>
        <LessonSidebarBody data={data} />
      </MobileSidebar>
    </>
  )
}

const iconButtonStyle: React.CSSProperties = {
  width: "var(--tap-target)",
  height: "var(--tap-target)",
  border: "1px solid rgba(11,11,15,0.08)",
  borderRadius: 10,
  background: "#fff",
  color: "#52525B",
  cursor: "pointer",
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  fontFamily: "inherit",
}
