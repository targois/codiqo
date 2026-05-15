const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

export default function MistakeBlock({ content }: { content: string }) {
  return (
    <div style={{
      background: "rgba(239,68,68,0.04)",
      border: "1px solid rgba(239,68,68,0.14)",
      borderLeft: "3px solid #EF4444",
      borderRadius: "0 16px 16px 0",
      padding: "22px 26px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
        <span style={{ fontSize: 13 }}>⚠</span>
        <span style={{ ...MONO, fontSize: 10.5, color: "#DC2626", letterSpacing: "0.08em" }}>
          COMMON MISTAKE
        </span>
      </div>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: "#27272A" }}>
        {content}
      </p>
    </div>
  )
}
