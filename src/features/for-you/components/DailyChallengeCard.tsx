"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import {
  loadChallenge,
  pickTodaysChallengeId,
} from "@/content/daily-challenges/registry"
import { useChallengeCompletion } from "@/shared/lib/useChallengeCompletion"
import type { DailyChallenge } from "@/content/daily-challenges/types"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

export default function DailyChallengeCard() {
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null)
  const completed = useChallengeCompletion(challenge?.id ?? null)

  useEffect(() => {
    let cancelled = false
    const id = pickTodaysChallengeId()
    if (!id) return
    loadChallenge(id).then((c) => {
      if (!cancelled) setChallenge(c)
    })
    return () => {
      cancelled = true
    }
  }, [])

  // Render a stable skeleton on the first paint so the dashboard layout
  // doesn't shift when the dynamic chunk resolves.
  const title = challenge?.title ?? "Today's challenge"
  const minutes = challenge?.estimatedMinutes ?? 5
  const hint = challenge?.hint ?? "Reveal the hint when you open the challenge."
  const xp = challenge?.xpReward ?? 25

  return (
    <div
      style={{
        background: "#0B0B0F",
        color: "#fff",
        borderRadius: 20,
        padding: 22,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        backgroundImage:
          "radial-gradient(500px 300px at 120% -10%, rgba(190,242,100,0.18), transparent 60%)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ ...MONO, fontSize: 11, color: "#BEF264", letterSpacing: "0.08em" }}>
          DAILY CHALLENGE
        </span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 11.5,
            color: "rgba(255,255,255,0.6)",
            ...MONO,
          }}
        >
          <ClockIcon /> {minutes} min
        </span>
      </div>

      <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>
        {title}
      </div>

      {challenge?.starterCode && (
        <pre
          style={{
            margin: 0,
            padding: "12px 14px",
            ...MONO,
            fontSize: 12,
            lineHeight: 1.55,
            color: "rgba(255,255,255,0.85)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 10,
            whiteSpace: "pre",
            overflowX: "auto",
            maxHeight: 130,
          }}
        >
          {challenge.starterCode}
        </pre>
      )}

      <div
        style={{
          display: "flex",
          gap: 10,
          fontSize: 12.5,
          color: "rgba(255,255,255,0.75)",
          lineHeight: 1.5,
        }}
      >
        <span
          style={{
            ...MONO,
            fontSize: 10.5,
            background: "rgba(190,242,100,0.16)",
            color: "#BEF264",
            padding: "2px 6px",
            borderRadius: 5,
            height: "fit-content",
            letterSpacing: "0.05em",
          }}
        >
          HINT
        </span>
        <span>{hint}</span>
      </div>

      {challenge ? (
        <Link
          href={`/challenge/${challenge.id}`}
          style={{
            marginTop: 6,
            height: 44,
            border: "none",
            borderRadius: 12,
            background: completed ? "rgba(190,242,100,0.18)" : "#BEF264",
            color: completed ? "#BEF264" : "#0B0B0F",
            fontFamily: "inherit",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            textDecoration: "none",
          }}
        >
          {completed ? (
            <>
              <CheckIcon /> Solved · +{xp} XP
            </>
          ) : (
            <>
              Solve challenge <ArrowRightIcon />
            </>
          )}
        </Link>
      ) : (
        <div
          style={{
            marginTop: 6,
            height: 44,
            borderRadius: 12,
            background: "rgba(255,255,255,0.06)",
          }}
        />
      )}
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

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
