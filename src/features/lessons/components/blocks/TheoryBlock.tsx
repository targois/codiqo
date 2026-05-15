const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

export default function TheoryBlock({ content }: { content: string }) {
  return (
    <div style={{
      background: "#fff",
      border: "1px solid rgba(11,11,15,0.07)",
      borderRadius: 16,
      padding: "22px 26px",
    }}>
      <div style={{ ...MONO, fontSize: 10.5, color: "#9CA3AF", letterSpacing: "0.08em", marginBottom: 14 }}>
        THEORY
      </div>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: "#27272A" }}>
        {content}
      </p>
    </div>
  )
}
