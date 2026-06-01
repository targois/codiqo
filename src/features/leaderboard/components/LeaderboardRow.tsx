"use client";

import { Flame } from "lucide-react";
import type { LeaderboardUser } from "@/features/leaderboard/types";
import Avatar from "@/features/friends/components/Avatar";
import { useBreakpoint } from "@/shared/lib/useBreakpoint";
import type { RowZone } from "@/features/leaderboard/utils/leagueMeta";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  user: LeaderboardUser;
  zone: RowZone;
}

const ZONE_STYLE: Record<RowZone, { border: string; chip: { bg: string; fg: string } | null }> = {
  promotion: {
    border: "rgba(190,242,100,0.45)",
    chip: { bg: "rgba(190,242,100,0.14)", fg: "#65A30D" },
  },
  neutral: {
    border: "rgba(11,11,15,0.06)",
    chip: null,
  },
  demotion: {
    border: "rgba(248,113,113,0.35)",
    chip: { bg: "rgba(248,113,113,0.10)", fg: "#DC2626" },
  },
};

export default function LeaderboardRow({ user, zone }: Props) {
  const style = ZONE_STYLE[zone];
  const { isMobile } = useBreakpoint();
  const name = user.displayName ?? user.username;

  return (
    <div
      style={{
        display: "grid",
        // Narrower rank column + tighter gaps on mobile keeps the row from
        // wrapping at 375px while every cell stays touch-comfortable.
        gridTemplateColumns: isMobile ? "32px 1fr auto" : "44px 1fr auto",
        gap: isMobile ? 10 : 14,
        alignItems: "center",
        padding: isMobile ? "10px 12px" : "12px 16px",
        background: user.isMe ? "#0B0B0F" : "#fff",
        color: user.isMe ? "#fff" : "#0B0B0F",
        border: `1px solid ${user.isMe ? "rgba(255,255,255,0.1)" : style.border}`,
        borderRadius: 14,
      }}
    >
      <div
        style={{
          ...MONO,
          fontSize: isMobile ? 14 : 16,
          fontWeight: 600,
          color: user.isMe ? "#BEF264" : "#9CA3AF",
          textAlign: "center",
          letterSpacing: "-0.02em",
        }}
      >
        {user.rank}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 10 : 12, minWidth: 0 }}>
        <Avatar
          username={user.username}
          displayName={user.displayName}
          avatarUrl={user.avatarUrl}
          size={isMobile ? 32 : 36}
        />
        <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: "-0.01em",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {name}
            {user.isMe && (
              <span
                style={{
                  ...MONO,
                  fontSize: 10,
                  marginLeft: 8,
                  padding: "2px 7px",
                  borderRadius: 999,
                  background: "rgba(190,242,100,0.18)",
                  color: "#BEF264",
                  letterSpacing: "0.06em",
                }}
              >
                YOU
              </span>
            )}
            {style.chip && !user.isMe && (
              <span
                style={{
                  ...MONO,
                  fontSize: 10,
                  marginLeft: 8,
                  padding: "2px 7px",
                  borderRadius: 999,
                  background: style.chip.bg,
                  color: style.chip.fg,
                  letterSpacing: "0.06em",
                }}
              >
                {zone === "promotion" ? "PROMOTE" : "DEMOTE"}
              </span>
            )}
          </div>
          <div
            style={{
              ...MONO,
              fontSize: 11,
              color: user.isMe ? "rgba(255,255,255,0.5)" : "#9CA3AF",
            }}
          >
            @{user.username} · L{user.level}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: isMobile ? 10 : 14,
          flexShrink: 0,
        }}
      >
        {/* Streak chip hides on mobile — the level chip in the username row
            still carries that signal, and we need the horizontal space for
            the XP value. */}
        {!isMobile && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              ...MONO,
              fontSize: 12,
              color: user.isMe
                ? "rgba(255,255,255,0.7)"
                : user.streak > 0
                  ? "#DC2626"
                  : "#9CA3AF",
            }}
          >
            <Flame size={12} strokeWidth={2} />
            {user.streak}
          </span>
        )}
        <span
          style={{
            ...MONO,
            fontSize: isMobile ? 13 : 14,
            fontWeight: 600,
            color: user.isMe ? "#BEF264" : "#0B0B0F",
          }}
        >
          {user.xp.toLocaleString()}
          <span
            style={{
              fontSize: 10,
              marginLeft: 4,
              color: user.isMe ? "rgba(190,242,100,0.6)" : "#9CA3AF",
            }}
          >
            XP
          </span>
        </span>
      </div>
    </div>
  );
}
