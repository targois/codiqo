const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

export default function DailyChallengeCard() {
  return (
    <div
      style={{
        background: "#0B0B0F",
        color: "#fff",
        borderRadius: 20,
        padding: 22,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        backgroundImage:
          "radial-gradient(500px 300px at 120% -10%, rgba(190,242,100,0.18), transparent 60%)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ ...MONO, fontSize: 11, color: "#BEF264", letterSpacing: "0.08em" }}>
          DAILY CHALLENGE
        </span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 11.5,
            color: "rgba(255,255,255,0.6)",
            ...MONO,
          }}
        >
          <ClockIcon /> 5 min
        </span>
      </div>

      <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>
        Fix the type error
      </div>

      <pre
        style={{
          margin: 0,
          padding: "12px 14px",
          ...MONO,
          fontSize: 12,
          lineHeight: 1.55,
          color: "rgba(255,255,255,0.85)",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 10,
          whiteSpace: "pre",
        }}
      >
        {`function pluck<T, K>(
  items: T[],
  key: `}
        <span style={{ color: "#F87171" }}>K</span>
        {`
) {
  return items.map(i => i[key]);
}`}
      </pre>

      <div
        style={{
          display: "flex",
          gap: 10,
          fontSize: 12.5,
          color: "rgba(255,255,255,0.75)",
          lineHeight: 1.5,
        }}
      >
        <span
          style={{
            ...MONO,
            fontSize: 10.5,
            background: "rgba(190,242,100,0.16)",
            color: "#BEF264",
            padding: "2px 6px",
            borderRadius: 5,
            height: "fit-content",
            letterSpacing: "0.05em",
          }}
        >
          HINT
        </span>
        <span>K needs to be constrained to keys of T.</span>
      </div>

      <button
        style={{
          marginTop: 6,
          height: 44,
          border: "none",
          borderRadius: 12,
          background: "#BEF264",
          color: "#0B0B0F",
          fontFamily: "inherit",
          fontSize: 14,
          fontWeight: 600,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        Solve challenge <ArrowRightIcon />
      </button>
    </div>
  );
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
