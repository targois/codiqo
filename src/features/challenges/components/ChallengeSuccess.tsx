"use client"

import Link from "next/link"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  xpReward: number
  /** True when XP was newly awarded during this session (vs. a returning visit). */
  xpAwardedNow: boolean
  /** When true, the user has solved this challenge before and isn't getting XP again. */
  alreadyCompletedBefore: boolean
}

// Dark, cinematic success card — matches the LessonCompletion aesthetic so
// the daily challenge feels like the same product as the lesson runtime.
export default function ChallengeSuccess({
  xpReward,
  xpAwardedNow,
  alreadyCompletedBefore,
}: Props) {
  return (
    <div
      style={{
        background: "#0B0B0F",
        backgroundImage:
          "radial-gradient(700px 400px at 110% 110%, rgba(190,242,100,0.22), transparent 60%), radial-gradient(500px 300px at -5% 110%, rgba(79,70,229,0.14), transparent 60%)",
        borderRadius: 24,
        padding: "30px 34px",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 999,
            background: "#BEF264",
            boxShadow: "0 0 0 4px rgba(190,242,100,0.22)",
          }}
        />
        <span style={{ ...MONO, fontSize: 11, color: "#BEF264", letterSpacing: "0.08em" }}>
          CHALLENGE COMPLETE
        </span>
      </div>

      <div style={{ fontSize: 32, fontWeight: 600, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
        Nice — all checks passed.
      </div>

      {xpAwardedNow ? (
        <div
          style={{
            ...MONO,
            fontSize: 44,
            fontWeight: 700,
            color: "#BEF264",
            lineHeight: 1,
            marginTop: 4,
          }}
        >
          +{xpReward}
          <span style={{ fontSize: 18, marginLeft: 6, color: "rgba(190,242,100,0.6)" }}>XP</span>
        </div>
      ) : (
        <p
          style={{
            margin: 0,
            fontSize: 14,
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.6,
          }}
        >
          {alreadyCompletedBefore
            ? "You've already earned XP for this challenge."
            : "XP awarded earlier in this session."}
        </p>
      )}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
        <Link
          href="/for-you"
          style={{
            display: "inline-flex",
            alignItems: "center",
            height: 44,
            padding: "0 22px",
            borderRadius: 12,
            background: "#BEF264",
            color: "#0B0B0F",
            fontSize: 14,
            fontWeight: 600,
            textDecoration: "none",
            fontFamily: "inherit",
          }}
        >
          Back to dashboard
        </Link>
        <Link
          href="/track/python"
          style={{
            display: "inline-flex",
            alignItems: "center",
            height: 44,
            padding: "0 18px",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.16)",
            background: "transparent",
            color: "#fff",
            fontSize: 14,
            textDecoration: "none",
            fontFamily: "inherit",
          }}
        >
          Continue learning
        </Link>
      </div>
    </div>
  )
}
