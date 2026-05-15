const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

export default function AnalogyBlock({ content }: { content: string }) {
  return (
    <div style={{
      background: "rgba(251,191,36,0.06)",
      border: "1px solid rgba(251,191,36,0.22)",
      borderRadius: 16,
      padding: "22px 26px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <span style={{ fontSize: 16, lineHeight: 1 }}>💡</span>
        <span style={{ ...MONO, fontSize: 10.5, color: "#92400E", letterSpacing: "0.08em" }}>
          REAL-WORLD ANALOGY
        </span>
      </div>
      <p style={{
        margin: 0,
        fontSize: 15,
        lineHeight: 1.75,
        color: "#78350F",
        fontStyle: "italic",
      }}>
        {content}
      </p>
    </div>
  )
}
