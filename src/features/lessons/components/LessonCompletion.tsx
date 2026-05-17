"use client"

import Link from "next/link"
import type { LessonCompleteResponse } from "@/features/lessons/types"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

// 100 XP per level — matches the `Math.floor(xp/100) + 1` formula in
// `lessonsApi.mapCompletion`. Kept local because it's a presentation concern
// (how to slice totalXp into a within-level progress bar).
const XP_PER_LEVEL = 100

interface Props {
  xpReward: number
  alreadyCompleted: boolean
  loading: boolean
  result: LessonCompleteResponse | null
  continueHref: string
}

// One card, one CTA. The XP, level progress, and level-up status are all
// folded in so the user sees the full reward picture in a single moment —
// no second "rewards" screen behind the Continue button.
export default function LessonCompletion({
  xpReward,
  alreadyCompleted,
  loading,
  result,
  continueHref,
}: Props) {
  // The XP block is shown immediately with the lesson's nominal reward
  // (optimistic) and then refined with the real totals once the backend
  // responds. Returning visitors don't see a reward block at all — they
  // already earned this XP previously.
  const showRewardBlock = !alreadyCompleted
  const xpDisplay = result?.xpEarned ?? xpReward

  return (
    <div style={cardStyle}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <h2
          style={{
            margin: 0,
            fontSize: 32,
            fontWeight: 600,
            color: "#fff",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Lesson Complete
        </h2>
        <p
          style={{
            margin: 0,
            fontSize: 14,
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.55,
          }}
        >
          {alreadyCompleted
            ? "Already mastered. Ready for the next one?"
            : "Ready for the next challenge?"}
        </p>
      </div>

      {showRewardBlock && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Eyebrow tone="lime">XP EARNED</Eyebrow>
          <XpAmount value={xpDisplay} />
          <ProgressionFooter result={result} loading={loading} />
        </div>
      )}

      <Link href={continueHref} style={primaryButtonStyle}>
        Continue
      </Link>
    </div>
  )
}

/* ─── Reward sub-blocks ──────────────────────────────── */

function Eyebrow({ children, tone }: { children: React.ReactNode; tone: "lime" | "muted" }) {
  const color = tone === "lime" ? "#BEF264" : "rgba(255,255,255,0.45)"
  const dot = tone === "lime" ? "#22C55E" : "#9CA3AF"
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: 999,
          background: dot,
          display: "block",
        }}
      />
      <span style={{ ...MONO, fontSize: 10.5, color, letterSpacing: "0.08em" }}>
        {children}
      </span>
    </div>
  )
}

function XpAmount({ value }: { value: number }) {
  return (
    <div
      style={{
        ...MONO,
        fontSize: 48,
        fontWeight: 700,
        color: "#BEF264",
        lineHeight: 1,
      }}
    >
      +{value}
      <span style={{ fontSize: 18, marginLeft: 6, color: "rgba(190,242,100,0.6)" }}>XP</span>
    </div>
  )
}

// Either a "LEVEL UP" badge with the unlocked level, or an inline progress
// bar that tells the user how close they are to the next level. While the
// API call is in flight we render a muted skeleton so the layout doesn't
// jump when the real numbers arrive.
function ProgressionFooter({
  result,
  loading,
}: {
  result: LessonCompleteResponse | null
  loading: boolean
}) {
  if (loading || !result) {
    return (
      <div
        style={{
          height: 36,
          maxWidth: 280,
          borderRadius: 10,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.06)",
          animation: "pulse 1.6s ease-in-out infinite",
        }}
        aria-label="Loading progression…"
      />
    )
  }

  if (result.leveledUp) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span
          style={{
            alignSelf: "flex-start",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            background: "rgba(190,242,100,0.15)",
            border: "1px solid rgba(190,242,100,0.3)",
            borderRadius: 999,
            ...MONO,
            fontSize: 11,
            letterSpacing: "0.08em",
            color: "#BEF264",
            fontWeight: 600,
          }}
        >
          <ArrowUpIcon /> LEVEL UP
        </span>
        <span
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.78)",
            lineHeight: 1.4,
          }}
        >
          Level {result.level} unlocked
        </span>
      </div>
    )
  }

  // XP earned within the current level, capped at the bar width.
  const xpInLevel = Math.max(
    0,
    Math.min(XP_PER_LEVEL, result.totalXp - (result.level - 1) * XP_PER_LEVEL),
  )
  const xpToNext = XP_PER_LEVEL - xpInLevel
  const percent = Math.round((xpInLevel / XP_PER_LEVEL) * 100)
  const nextLevel = result.level + 1

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 320 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ ...MONO, fontSize: 11, color: "rgba(255,255,255,0.55)", letterSpacing: "0.05em" }}>
          {xpInLevel} / {XP_PER_LEVEL} XP TO LEVEL {nextLevel}
        </span>
        <span style={{ ...MONO, fontSize: 11, color: "rgba(190,242,100,0.7)" }}>
          {xpToNext} XP left
        </span>
      </div>
      <div
        style={{
          height: 6,
          background: "rgba(255,255,255,0.06)",
          borderRadius: 999,
          overflow: "hidden",
        }}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span
          style={{
            display: "block",
            height: "100%",
            width: `${percent}%`,
            background: "linear-gradient(90deg, #BEF264, #4F46E5)",
            borderRadius: 999,
            transition: "width 0.6s ease",
          }}
        />
      </div>
    </div>
  )
}

function ArrowUpIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  )
}

/* ─── Styles ─────────────────────────────────────────── */

const cardStyle: React.CSSProperties = {
  background: "#0B0B0F",
  backgroundImage:
    "radial-gradient(700px 400px at 110% 110%, rgba(79,70,229,0.35), transparent 60%), radial-gradient(500px 300px at -5% 110%, rgba(190,242,100,0.07), transparent 60%)",
  borderRadius: 24,
  padding: "32px 36px",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: 24,
}

const primaryButtonStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  height: 46,
  padding: "0 32px",
  borderRadius: 12,
  background: "#4F46E5",
  color: "#fff",
  fontSize: 15,
  fontWeight: 600,
  textDecoration: "none",
  fontFamily: "inherit",
  boxShadow: "0 1px 0 rgba(255,255,255,0.08) inset, 0 8px 24px -8px rgba(79,70,229,0.5)",
}
