const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

export default function ForYouTopBar() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "16px 32px",
        borderBottom: "1px solid rgba(11,11,15,0.06)",
        background: "rgba(255,255,255,0.6)",
        backdropFilter: "blur(8px)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      {/* Search */}
      <div
        style={{
          flex: 1,
          maxWidth: 480,
          height: 40,
          border: "1px solid rgba(11,11,15,0.08)",
          background: "#fff",
          borderRadius: 12,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 14px",
        }}
      >
        <SearchIcon />
        <input
          placeholder="Search lessons, projects, concepts…"
          style={{
            flex: 1,
            border: "none",
            background: "transparent",
            outline: "none",
            fontFamily: "inherit",
            fontSize: 14,
            color: "#0B0B0F",
          }}
        />
        <span
          style={{
            ...MONO,
            fontSize: 11,
            color: "#9CA3AF",
            border: "1px solid rgba(11,11,15,0.08)",
            padding: "2px 6px",
            borderRadius: 6,
          }}
        >
          ⌘K
        </span>
      </div>

      {/* Actions */}
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
        {/* Bell */}
        <button
          style={{
            width: 38,
            height: 38,
            border: "1px solid rgba(11,11,15,0.08)",
            background: "#fff",
            borderRadius: 10,
            cursor: "pointer",
            color: "#52525B",
            display: "grid",
            placeItems: "center",
            position: "relative",
          }}
        >
          <BellIcon />
          <span
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              width: 7,
              height: 7,
              borderRadius: 999,
              background: "#EF4444",
              border: "2px solid #fff",
            }}
          />
        </button>

        {/* Gear */}
        <button
          style={{
            width: 38,
            height: 38,
            border: "1px solid rgba(11,11,15,0.08)",
            background: "#fff",
            borderRadius: 10,
            cursor: "pointer",
            color: "#52525B",
            display: "grid",
            placeItems: "center",
          }}
        >
          <GearIcon />
        </button>

        {/* Upgrade */}
        <button
          style={{
            height: 38,
            padding: "0 14px",
            border: "1px solid rgba(11,11,15,0.1)",
            borderRadius: 10,
            background: "#fff",
            fontFamily: "inherit",
            fontSize: 13,
            fontWeight: 500,
            color: "#0B0B0F",
            display: "flex",
            alignItems: "center",
            gap: 8,
            cursor: "pointer",
          }}
        >
          <SparkIcon /> Upgrade to Pro
        </button>
      </div>
    </header>
  );
}

function SearchIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
}
function BellIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
}
function GearIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
}
function SparkIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>;
}
