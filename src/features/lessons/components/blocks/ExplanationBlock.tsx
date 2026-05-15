import type { ExplanationLine } from "@/features/lessons/types"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  lines: ExplanationLine[]
}

export default function ExplanationBlock({ lines }: Props) {
  return (
    <div style={{
      background: "#fff",
      border: "1px solid rgba(11,11,15,0.07)",
      borderRadius: 16,
      padding: "22px 26px",
    }}>
      <div style={{ ...MONO, fontSize: 10.5, color: "#9CA3AF", letterSpacing: "0.08em", marginBottom: 16 }}>
        CODE BREAKDOWN
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {lines.map((line, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
            {/* Arrow */}
            <span style={{ color: "#4F46E5", fontSize: 14, lineHeight: "1.6", flexShrink: 0 }}>▸</span>
            {/* Marker pill */}
            <span style={{
              ...MONO,
              fontSize: 11,
              color: "#4F46E5",
              background: "rgba(79,70,229,0.08)",
              border: "1px solid rgba(79,70,229,0.14)",
              borderRadius: 999,
              padding: "1px 9px",
              whiteSpace: "nowrap",
              flexShrink: 0,
              lineHeight: "1.6",
            }}>
              {line.marker}
            </span>
            {/* Explanation */}
            <span style={{ fontSize: 14, lineHeight: 1.65, color: "#27272A" }}>
              {line.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
