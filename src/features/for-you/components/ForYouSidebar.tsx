import Link from "next/link";
import type { ForYouUser } from "@/features/for-you/types";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  user: ForYouUser;
}

const NAV = [
  { id: "home",        label: "For you",       icon: HomeIcon,        active: true },
  { id: "path",        label: "Learning path", icon: PathIcon,        active: false },
  { id: "practice",   label: "Practice",      icon: CodeIcon,        active: false, badge: "3" },
  { id: "projects",   label: "Projects",      icon: BoxIcon,         active: false },
  { id: "leaderboard",label: "Leaderboard",   icon: TrophyIcon,      active: false },
  { id: "community",  label: "Community",     icon: PeopleIcon,      active: false },
];

const TRACKS = [
  { id: "ts",    name: "TypeScript", color: "#3178C6", pct: 32 },
  { id: "js",    name: "JavaScript", color: "#F7DF1E", pct: 78 },
  { id: "react", name: "React",      color: "#61DAFB", pct: 14 },
];

export default function ForYouSidebar({ user }: Props) {
  return (
    <aside
      style={{
        background: "#fff",
        borderRight: "1px solid rgba(11,11,15,0.06)",
        padding: "20px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        width: 260,
        flexShrink: 0,
      }}
      className="hidden md:flex"
    >
      {/* Brand */}
      <Link
        href="/for-you"
        style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 8px", textDecoration: "none" }}
      >
        <span style={{ ...MONO, fontSize: 20, fontWeight: 600 }}>
          <span style={{ color: "#4F46E5" }}>{"{"}</span>
          <span style={{ color: "#BEF264" }}>c</span>
          <span style={{ color: "#4F46E5" }}>{"}"}</span>
        </span>
        <span style={{ ...MONO, fontSize: 15, color: "#0B0B0F" }}>Codiqo</span>
      </Link>

      {/* Nav */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV.map((item) => (
          <Link
            key={item.id}
            href={item.id === "home" ? "/for-you" : "#"}
            style={{
              height: 38,
              padding: "0 10px",
              border: "none",
              background: item.active ? "#0B0B0F" : "transparent",
              borderRadius: 10,
              color: item.active ? "#fff" : "#52525B",
              fontSize: 14,
              fontFamily: "inherit",
              fontWeight: item.active ? 500 : 400,
              display: "flex",
              alignItems: "center",
              gap: 12,
              textDecoration: "none",
              transition: "background 0.12s",
            }}
          >
            <span style={{ display: "flex" }}><item.icon /></span>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && (
              <span
                style={{
                  ...MONO,
                  fontSize: 11,
                  background: "#BEF264",
                  color: "#0B0B0F",
                  padding: "2px 7px",
                  borderRadius: 999,
                  fontWeight: 600,
                }}
              >
                {item.badge}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* Divider */}
      <div style={{ height: 1, background: "rgba(11,11,15,0.06)", margin: "4px 8px" }} />

      {/* Tracks */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "0 4px" }}>
        <div
          style={{
            ...MONO,
            fontSize: 10.5,
            color: "#9CA3AF",
            letterSpacing: "0.08em",
            padding: "4px 4px 6px",
          }}
        >
          YOUR TRACKS
        </div>
        {TRACKS.map((track) => (
          <button
            key={track.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 8px",
              border: "none",
              background: "transparent",
              borderRadius: 10,
              cursor: "pointer",
              fontFamily: "inherit",
              textAlign: "left",
              width: "100%",
            }}
          >
            <span
              style={{
                width: 26,
                height: 26,
                borderRadius: 7,
                display: "grid",
                placeItems: "center",
                ...MONO,
                fontWeight: 700,
                fontSize: 10,
                flexShrink: 0,
                background: track.color,
                color: track.color === "#F7DF1E" ? "#0B0B0F" : "#fff",
              }}
            >
              {track.name.slice(0, 2)}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: "#27272A", marginBottom: 4 }}>{track.name}</div>
              <div
                style={{
                  height: 4,
                  background: "rgba(11,11,15,0.06)",
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    display: "block",
                    height: "100%",
                    width: `${track.pct}%`,
                    background: "#0B0B0F",
                    borderRadius: 999,
                  }}
                />
              </div>
            </div>
            <span style={{ ...MONO, fontSize: 11, color: "#9CA3AF" }}>{track.pct}%</span>
          </button>
        ))}
      </div>

      {/* User block */}
      <div style={{ marginTop: "auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 10px",
            border: "1px solid rgba(11,11,15,0.06)",
            borderRadius: 12,
            background: "#FAFAF7",
          }}
        >
          <span
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              background: "linear-gradient(135deg, #4F46E5, #BEF264)",
              display: "grid",
              placeItems: "center",
              color: "#fff",
              fontWeight: 600,
              fontSize: 13,
              flexShrink: 0,
            }}
          >
            J
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#0B0B0F" }}>jane_dev</div>
            <div style={{ ...MONO, fontSize: 11, color: "#6B7280" }}>
              Level {user.level} · {user.xp.toLocaleString()} XP
            </div>
          </div>
          <button
            style={{
              width: 26,
              height: 26,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: "#6B7280",
              display: "grid",
              placeItems: "center",
            }}
          >
            <DotsIcon />
          </button>
        </div>
      </div>
    </aside>
  );
}

function HomeIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12l9-9 9 9"/><path d="M5 10v10h14V10"/></svg>;
}
function PathIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h6a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8"/></svg>;
}
function CodeIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
}
function BoxIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8l-9-5-9 5v8l9 5 9-5z"/><path d="M3.27 6.96L12 12l8.73-5.04"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>;
}
function TrophyIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M17 4h3v3a3 3 0 0 1-3 3"/><path d="M7 4H4v3a3 3 0 0 0 3 3"/></svg>;
}
function PeopleIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}
function DotsIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>;
}
