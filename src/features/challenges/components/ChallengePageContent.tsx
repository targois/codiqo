"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import ChallengeEditor from "@/features/challenges/components/ChallengeEditor"
import ChallengeOutput from "@/features/challenges/components/ChallengeOutput"
import ChallengeSuccess from "@/features/challenges/components/ChallengeSuccess"
import ChallengeValidation from "@/features/challenges/components/ChallengeValidation"
import {
  hasValidator,
  validateChallenge,
  type ValidationResult,
} from "@/features/challenges/validators"
import { markChallengeCompleted } from "@/shared/lib/challengeProgress"
import { useChallengeCompletion } from "@/shared/lib/useChallengeCompletion"
import { emitProgressionEvent } from "@/shared/lib/progressionEvents"
import type { DailyChallenge } from "@/content/daily-challenges/types"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

const DIFFICULTY_STYLES: Record<DailyChallenge["difficulty"], { bg: string; color: string }> = {
  BEGINNER:     { bg: "rgba(34,197,94,0.15)",  color: "#16A34A" },
  INTERMEDIATE: { bg: "rgba(251,191,36,0.15)", color: "#92400E" },
  ADVANCED:     { bg: "rgba(239,68,68,0.12)",  color: "#DC2626" },
}

interface Props {
  challenge: DailyChallenge
}

export default function ChallengePageContent({ challenge }: Props) {
  const [code, setCode] = useState(challenge.starterCode)
  const [hintRevealed, setHintRevealed] = useState(false)
  const [isChecking, setIsChecking] = useState(false)
  const [result, setResult] = useState<ValidationResult | null>(null)
  // True only for the success state shown in *this* session — used to
  // animate the XP banner without double-counting on a refresh.
  const [xpAwardedNow, setXpAwardedNow] = useState(false)

  const wasAlreadyCompleted = useChallengeCompletion(challenge.id)
  const validatorWired = hasValidator(challenge.id)

  const outputState: "idle" | "success" | "error" = useMemo(() => {
    if (!result) return "idle"
    return result.success ? "success" : "error"
  }, [result])

  const isCompleted = wasAlreadyCompleted || result?.success === true

  function handleRunCheck() {
    if (isChecking) return
    setIsChecking(true)
    // The actual check is synchronous; the short delay sells the action and
    // keeps focus on the button before the result lands.
    window.setTimeout(() => {
      const next = validateChallenge(challenge.id, code)
      setResult(next)
      if (next.success && !wasAlreadyCompleted) {
        // XP is awarded exactly once per challenge — `markChallengeCompleted`
        // is idempotent, and we only flip the banner flag when it's genuinely
        // new completion.
        markChallengeCompleted(challenge.id)
        setXpAwardedNow(true)
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new StorageEvent("storage", { key: "codiqo:python:completed-challenges" }),
          )
        }
        // Tell the NotificationOrchestrator a progression event happened so
        // badges/mastery/recs/reviews refetch in the background.
        emitProgressionEvent("challenge-completed")
      }
      setIsChecking(false)
    }, 220)
  }

  function handleReset() {
    setCode(challenge.starterCode)
    setResult(null)
  }

  const diff = DIFFICULTY_STYLES[challenge.difficulty]

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAF7", color: "#0B0B0F" }}>
      <div
        style={{
          maxWidth: 820,
          margin: "0 auto",
          padding: "32px 32px 64px",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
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
          ← Dashboard
        </Link>

        {/* Cinematic hero — kept verbatim from the previous design. */}
        <div
          style={{
            background: "#0B0B0F",
            backgroundImage:
              "radial-gradient(900px 500px at 110% 120%, rgba(190,242,100,0.18), transparent 60%), radial-gradient(600px 400px at -5% -5%, rgba(79,70,229,0.18), transparent 60%)",
            borderRadius: 24,
            padding: "32px 36px",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              ...MONO,
              fontSize: 11,
              color: "#BEF264",
              letterSpacing: "0.08em",
            }}
          >
            DAILY CHALLENGE
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 36,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {challenge.title}
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              color: "rgba(255,255,255,0.65)",
              maxWidth: 520,
              lineHeight: 1.55,
            }}
          >
            {challenge.description}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
            <Pill bg={diff.bg} color={diff.color}>{challenge.difficulty}</Pill>
            <Pill bg="rgba(255,255,255,0.08)" color="rgba(255,255,255,0.65)">
              {challenge.estimatedMinutes} min
            </Pill>
            <Pill bg="rgba(190,242,100,0.12)" color="#BEF264">
              +{challenge.xpReward} XP
            </Pill>
            {!validatorWired && (
              <Pill bg="rgba(251,191,36,0.16)" color="#FBBF24">
                preview
              </Pill>
            )}
          </div>
        </div>

        {/* Brief */}
        <Card>
          <SectionLabel>BRIEF</SectionLabel>
          <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.7, color: "#27272A" }}>
            {challenge.prompt}
          </p>
        </Card>

        {/* Editable code */}
        <ChallengeEditor
          code={code}
          onChange={setCode}
          filename={`${challenge.id}.py`}
          disabled={isCompleted}
        />

        {/* Run / Reset row */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <button
            onClick={handleRunCheck}
            disabled={isChecking || isCompleted}
            style={{
              height: 46,
              padding: "0 24px",
              borderRadius: 12,
              border: "none",
              background: isCompleted ? "rgba(190,242,100,0.18)" : "#0B0B0F",
              color: isCompleted ? "#BEF264" : "#fff",
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "inherit",
              cursor: isChecking || isCompleted ? "not-allowed" : "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: isCompleted
                ? "none"
                : "0 1px 0 rgba(255,255,255,0.08) inset, 0 8px 24px -8px rgba(11,11,15,0.4)",
            }}
          >
            {isChecking ? (
              <>
                <Spinner /> Checking…
              </>
            ) : isCompleted ? (
              <>
                <CheckIcon /> Already solved
              </>
            ) : (
              <>
                Run Check <PlayIcon />
              </>
            )}
          </button>
          <button
            onClick={handleReset}
            disabled={isChecking}
            style={{
              height: 46,
              padding: "0 18px",
              borderRadius: 12,
              border: "1px solid rgba(11,11,15,0.1)",
              background: "#fff",
              color: "#0B0B0F",
              fontSize: 14,
              fontFamily: "inherit",
              cursor: isChecking ? "not-allowed" : "pointer",
            }}
          >
            Reset starter
          </button>
          {result && !result.success && (
            <span style={{ ...MONO, fontSize: 12, color: "#9CA3AF" }}>
              {result.checks.filter((c) => c.passed).length}/{result.checks.length} checks passing
            </span>
          )}
        </div>

        {/* Output preview */}
        <ChallengeOutput
          expected={challenge.expectedOutput}
          simulated={result?.simulatedOutput ?? null}
          state={outputState}
        />

        {/* Validation card — only shown on a failed run */}
        {result && !result.success && (
          <ChallengeValidation checks={result.checks} />
        )}

        {/* Success card — shown for both fresh and returning completion */}
        {isCompleted && (
          <ChallengeSuccess
            xpReward={challenge.xpReward}
            xpAwardedNow={xpAwardedNow}
            alreadyCompletedBefore={wasAlreadyCompleted && !xpAwardedNow}
          />
        )}

        {/* Hint — kept low-key so it doesn't compete with validation feedback */}
        {!isCompleted && (
          <Card>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <SectionLabel>HINT</SectionLabel>
              {!hintRevealed && (
                <button
                  onClick={() => setHintRevealed(true)}
                  style={{
                    border: "1px solid rgba(11,11,15,0.1)",
                    background: "#fff",
                    borderRadius: 10,
                    padding: "5px 12px",
                    fontSize: 12,
                    color: "#0B0B0F",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Reveal hint
                </button>
              )}
            </div>
            {hintRevealed ? (
              <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.65, color: "#27272A" }}>
                {challenge.hint}
              </p>
            ) : (
              <p style={{ margin: "10px 0 0", fontSize: 13, color: "#9CA3AF" }}>
                Stuck? Reveal the hint when you&apos;re ready.
              </p>
            )}
          </Card>
        )}
      </div>
    </div>
  )
}

function Pill({ children, bg, color }: { children: React.ReactNode; bg: string; color: string }) {
  return (
    <span
      style={{
        ...MONO,
        fontSize: 11,
        fontWeight: 500,
        padding: "4px 12px",
        borderRadius: 999,
        background: bg,
        color,
        letterSpacing: "0.04em",
      }}
    >
      {children}
    </span>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.07)",
        borderRadius: 16,
        padding: "22px 26px",
      }}
    >
      {children}
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        ...MONO,
        fontSize: 10.5,
        color: "#9CA3AF",
        letterSpacing: "0.08em",
      }}
    >
      {children}
    </div>
  )
}

function PlayIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="6 4 20 12 6 20" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function Spinner() {
  return (
    <span
      style={{
        width: 14,
        height: 14,
        borderRadius: 999,
        border: "2px solid rgba(255,255,255,0.3)",
        borderTopColor: "#fff",
        animation: "spin 0.7s linear infinite",
        display: "inline-block",
      }}
    />
  )
}
