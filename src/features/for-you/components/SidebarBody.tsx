"use client";

import Link from "next/link";
import type { ForYouUser, TrackProgress } from "@/features/for-you/types";
import SidebarUserCard from "./SidebarUserCard";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

const NAV = [
  { id: "home",        label: "For you",     icon: HomeIcon,   href: "/for-you" },
  { id: "leaderboard", label: "Leaderboard", icon: TrophyIcon, href: "/leaderboard" },
  { id: "challenges",  label: "Challenges",  icon: BoltIcon,   href: "/challenges" },
  { id: "community",   label: "Community",   icon: PeopleIcon, href: "/profile" },
];

export const LANG_META: Record<string, { name: string; color: string }> = {
  JAVASCRIPT: { name: "JavaScript", color: "#F7DF1E" },
  TYPESCRIPT: { name: "TypeScript", color: "#3178C6" },
  PYTHON:     { name: "Python",     color: "#3776AB" },
  HTML_CSS:   { name: "HTML/CSS",   color: "#E34F26" },
  RUST:       { name: "Rust",       color: "#CE422B" },
  GO:         { name: "Go",         color: "#00ACD7" },
  SQL:        { name: "SQL",        color: "#336791" },
  SWIFT:      { name: "Swift",      color: "#FA7343" },
};

interface Props {
  user: ForYouUser;
  tracks: TrackProgress[];
  activePage?: string;
}

// Shared sidebar content used by both the desktop `ForYouSidebar` (border-right
// aside) and the mobile drawer (`MobileNav` → `MobileSidebar`). Pure
// presentation — no drawer-state knowledge; navigation closes the parent
// drawer via the `usePathname` effect inside `MobileSidebar`.
export default function SidebarBody({ user, tracks, activePage = "home" }: Props) {
  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        gap: 18,
        padding: "20px 16px",
        overflowY: "auto",
      }}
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
        {NAV.map((item) => {
          const isActive = activePage === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              style={{
                minHeight: "var(--tap-target)",
                padding: "0 12px",
                border: "none",
                background: isActive ? "#0B0B0F" : "transparent",
                borderRadius: 10,
                color: isActive ? "#fff" : "#52525B",
                fontSize: 14,
                fontFamily: "inherit",
                fontWeight: isActive ? 500 : 400,
                display: "flex",
                alignItems: "center",
                gap: 12,
                textDecoration: "none",
                transition: "background 0.12s",
              }}
            >
              <span style={{ display: "flex" }}><item.icon /></span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Divider */}
      <div style={{ height: 1, background: "rgba(11,11,15,0.06)", margin: "4px 8px" }} />

      {/* Tracks */}
      {tracks.length > 0 && (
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
          {tracks.map((track) => {
            const meta = LANG_META[track.language] ?? { name: track.language, color: "#6B7280" };
            const chipBg = meta.color;
            const chipColor = chipBg === "#F7DF1E" ? "#0B0B0F" : "#fff";
            const initials = meta.name.slice(0, 2);
            return (
              <button
                key={track.language}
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
                  minHeight: "var(--tap-target)",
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
                    background: chipBg,
                    color: chipColor,
                  }}
                >
                  {initials}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, color: "#27272A", marginBottom: 4 }}>{meta.name}</div>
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
                        width: `${track.progressPercent}%`,
                        background: "#0B0B0F",
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
                <span style={{ ...MONO, fontSize: 11, color: "#9CA3AF" }}>{track.progressPercent}%</span>
              </button>
            );
          })}
        </div>
      )}

      {/* User card */}
      <SidebarUserCard user={user} />
    </div>
  );
}

function HomeIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12l9-9 9 9"/><path d="M5 10v10h14V10"/></svg>;
}
function TrophyIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M17 4h3v3a3 3 0 0 1-3 3"/><path d="M7 4H4v3a3 3 0 0 0 3 3"/></svg>;
}
function PeopleIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}
function BoltIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
}
