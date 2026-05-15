const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

export default function SmallCards() {
  return (
    <div>
      {/* Ship a project — coming soon, locked state */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 16px",
          background: "#FAFAF7",
          border: "1px dashed rgba(11,11,15,0.12)",
          borderRadius: 16,
          cursor: "default",
          opacity: 0.72,
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: "rgba(11,11,15,0.05)",
            color: "#9CA3AF",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <LockIcon />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: "#52525B" }}>Projects</div>
          <div style={{ fontSize: 12.5, color: "#9CA3AF", marginTop: 2 }}>
            Coming in the next update
          </div>
        </div>
        <span
          style={{
            ...MONO,
            fontSize: 10,
            background: "rgba(11,11,15,0.06)",
            color: "#9CA3AF",
            padding: "2px 7px",
            borderRadius: 5,
            letterSpacing: "0.05em",
            flexShrink: 0,
          }}
        >
          SOON
        </span>
      </div>
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
