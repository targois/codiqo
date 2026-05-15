"use client"

import { useState } from "react"
import type { QuizBlock as QuizBlockType } from "@/features/lessons/types"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  block: QuizBlockType
  onPass: () => void
}

export default function QuizBlock({ block, onPass }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const isCorrect = submitted && selected === block.correctId
  const isWrong = submitted && selected !== block.correctId

  function handleSubmit() {
    if (!selected) return
    setSubmitted(true)
    if (selected === block.correctId) {
      onPass()
    }
  }

  function handleTryAgain() {
    setSelected(null)
    setSubmitted(false)
  }

  function getOptionStyle(optionId: string): React.CSSProperties {
    const base: React.CSSProperties = {
      display: "flex",
      alignItems: "flex-start",
      gap: 10,
      padding: "13px 16px",
      borderRadius: 12,
      cursor: submitted ? "default" : "pointer",
      textAlign: "left",
      fontFamily: "inherit",
      fontSize: 14,
      lineHeight: 1.55,
      transition: "border 0.12s, background 0.12s",
      width: "100%",
    }

    if (!submitted) {
      if (selected === optionId) {
        return { ...base, border: "1px solid #4F46E5", background: "rgba(79,70,229,0.06)", color: "#4F46E5" }
      }
      return { ...base, border: "1px solid rgba(11,11,15,0.08)", background: "#fff", color: "#27272A" }
    }

    // submitted
    if (optionId === block.correctId) {
      return { ...base, border: "1px solid #16A34A", background: "rgba(22,163,74,0.06)", color: "#15803D" }
    }
    if (selected === optionId) {
      return { ...base, border: "1px solid #DC2626", background: "rgba(220,38,38,0.04)", color: "#DC2626" }
    }
    return { ...base, border: "1px solid rgba(11,11,15,0.06)", background: "#fafafa", color: "#9CA3AF" }
  }

  return (
    <div style={{
      background: "#fff",
      border: "1px solid rgba(11,11,15,0.07)",
      borderRadius: 16,
      padding: "26px 28px",
      display: "flex",
      flexDirection: "column",
      gap: 18,
    }}>
      {/* Header */}
      <div>
        <div style={{ ...MONO, fontSize: 10.5, color: "#4F46E5", letterSpacing: "0.08em", marginBottom: 12 }}>
          ASSESSMENT
        </div>
        <p style={{ margin: 0, fontSize: 18, fontWeight: 600, lineHeight: 1.45, color: "#0B0B0F" }}>
          {block.question}
        </p>
      </div>

      {/* Optional code */}
      {block.code && (
        <pre style={{
          ...MONO,
          background: "rgba(11,11,15,0.05)",
          padding: 14,
          borderRadius: 12,
          fontSize: 13,
          lineHeight: 1.65,
          margin: 0,
          overflowX: "auto",
          color: "#27272A",
        }}>
          {block.code}
        </pre>
      )}

      {/* Options grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 10,
      }}>
        {block.options.map((option) => (
          <button
            key={option.id}
            onClick={() => !submitted && setSelected(option.id)}
            style={getOptionStyle(option.id)}
          >
            <span style={{
              ...MONO,
              fontSize: 11,
              fontWeight: 600,
              width: 22,
              height: 22,
              borderRadius: 6,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(11,11,15,0.06)",
              flexShrink: 0,
              color: "inherit",
            }}>
              {option.id}
            </span>
            <span style={{ flex: 1 }}>{option.label}</span>
          </button>
        ))}
      </div>

      {/* Feedback banner */}
      {submitted && (
        <div style={{
          padding: "13px 16px",
          borderRadius: 12,
          background: isCorrect ? "rgba(22,163,74,0.06)" : "rgba(220,38,38,0.04)",
          border: `1px solid ${isCorrect ? "rgba(22,163,74,0.2)" : "rgba(220,38,38,0.14)"}`,
          color: isCorrect ? "#15803D" : "#DC2626",
          fontSize: 14,
          lineHeight: 1.6,
        }}>
          <span style={{ fontWeight: 600 }}>
            {isCorrect ? "✓ Correct! " : "✗ Not quite. "}
          </span>
          {block.explanation}
        </div>
      )}

      {/* Action button */}
      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={!selected}
          style={{
            alignSelf: "flex-start",
            height: 42,
            padding: "0 22px",
            borderRadius: 12,
            border: "none",
            background: selected ? "#0B0B0F" : "rgba(11,11,15,0.08)",
            color: selected ? "#fff" : "#9CA3AF",
            fontSize: 14,
            fontWeight: 500,
            fontFamily: "inherit",
            cursor: selected ? "pointer" : "not-allowed",
            transition: "background 0.12s, color 0.12s",
          }}
        >
          Check answer
        </button>
      )}

      {isWrong && (
        <button
          onClick={handleTryAgain}
          style={{
            alignSelf: "flex-start",
            height: 42,
            padding: "0 22px",
            borderRadius: 12,
            border: "1px solid rgba(11,11,15,0.12)",
            background: "#fff",
            color: "#0B0B0F",
            fontSize: 14,
            fontWeight: 500,
            fontFamily: "inherit",
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      )}
    </div>
  )
}
