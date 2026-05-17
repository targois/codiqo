const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  expected: string | undefined
  simulated: string | null
  state: "idle" | "success" | "error"
}

// Shows the "Your Output" panel next to the brief. Before the user runs a
// check we just echo the expected output (so they know the target); after,
// we show the simulated preview the validator produced so the user sees
// the impact of their code without ever running real Python.
export default function ChallengeOutput({ expected, simulated, state }: Props) {
  const labelColor =
    state === "success" ? "#BEF264" : state === "error" ? "#FCA5A5" : "#9CA3AF"
  const label =
    state === "success" ? "YOUR OUTPUT" : state === "error" ? "YOUR OUTPUT" : "EXPECTED OUTPUT"
  const body = state === "idle" ? expected ?? "" : simulated ?? ""

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.07)",
        borderRadius: 16,
        padding: "22px 26px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 999,
            background:
              state === "success" ? "#22C55E" : state === "error" ? "#EF4444" : "rgba(11,11,15,0.18)",
          }}
        />
        <span
          style={{
            ...MONO,
            fontSize: 10.5,
            color: labelColor,
            letterSpacing: "0.08em",
          }}
        >
          {label}
        </span>
      </div>
      <pre
        style={{
          margin: 0,
          padding: 14,
          background: "rgba(11,11,15,0.04)",
          border: "1px solid rgba(11,11,15,0.06)",
          borderRadius: 12,
          ...MONO,
          fontSize: 13,
          lineHeight: 1.6,
          color: "#27272A",
          overflowX: "auto",
          whiteSpace: "pre",
          minHeight: 80,
        }}
      >
        {body || " "}
      </pre>
    </div>
  )
}
