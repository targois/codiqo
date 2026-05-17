import type { ValidationCheck } from "@/features/challenges/validators"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  checks: ValidationCheck[]
}

// Educational, not punitive — passed checks stay visible as small green
// rows so the user sees their progress; failed checks expand with a short
// inline hint underneath.
export default function ChallengeValidation({ checks }: Props) {
  if (checks.length === 0) return null

  return (
    <div
      style={{
        background: "rgba(239,68,68,0.04)",
        border: "1px solid rgba(239,68,68,0.18)",
        borderLeft: "3px solid #EF4444",
        borderRadius: "0 16px 16px 0",
        padding: "22px 26px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13 }}>⚠</span>
        <span
          style={{
            ...MONO,
            fontSize: 10.5,
            color: "#DC2626",
            letterSpacing: "0.08em",
          }}
        >
          KEEP GOING
        </span>
      </div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        {checks.map((check) => (
          <CheckRow key={check.id} check={check} />
        ))}
      </ul>
    </div>
  )
}

function CheckRow({ check }: { check: ValidationCheck }) {
  const passed = check.passed
  return (
    <li
      style={{
        display: "grid",
        gridTemplateColumns: "20px 1fr",
        gap: 10,
        alignItems: "start",
      }}
    >
      <span
        style={{
          display: "inline-grid",
          placeItems: "center",
          width: 20,
          height: 20,
          marginTop: 1,
          borderRadius: 999,
          background: passed ? "rgba(22,163,74,0.12)" : "rgba(220,38,38,0.10)",
          color: passed ? "#16A34A" : "#DC2626",
        }}
      >
        {passed ? <CheckIcon /> : <CrossIcon />}
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span
          style={{
            fontSize: 14,
            color: passed ? "#16A34A" : "#0B0B0F",
            fontWeight: passed ? 500 : 600,
            lineHeight: 1.45,
            textDecoration: passed ? "line-through" : "none",
            textDecorationColor: "rgba(22,163,74,0.4)",
          }}
        >
          {check.label}
        </span>
        {!passed && check.hint && (
          <span style={{ fontSize: 13, color: "#52525B", lineHeight: 1.55 }}>{check.hint}</span>
        )}
      </div>
    </li>
  )
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function CrossIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  )
}
