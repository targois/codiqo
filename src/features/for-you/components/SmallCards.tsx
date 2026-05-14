export default function SmallCards() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 16px",
          background: "#fff",
          border: "1px solid rgba(11,11,15,0.06)",
          borderRadius: 16,
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: "rgba(79,70,229,0.1)",
            color: "#3730A3",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <PeopleIcon />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 500 }}>Study group</div>
          <div style={{ fontSize: 12.5, color: "#6B7280", marginTop: 2 }}>
            4 friends are coding right now
          </div>
        </div>
        <span style={{ color: "#9CA3AF", fontSize: 18 }}>→</span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 16px",
          background: "#fff",
          border: "1px solid rgba(11,11,15,0.06)",
          borderRadius: 16,
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: "rgba(190,242,100,0.16)",
            color: "#3F6212",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <BoltIcon />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 500 }}>Ship a project</div>
          <div style={{ fontSize: 12.5, color: "#6B7280", marginTop: 2 }}>
            Build a typed REST client in 45 min
          </div>
        </div>
        <span style={{ color: "#9CA3AF", fontSize: 18 }}>→</span>
      </div>
    </div>
  );
}

function PeopleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
