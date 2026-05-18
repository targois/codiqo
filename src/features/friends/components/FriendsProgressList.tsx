"use client";

import { Flame } from "lucide-react";
import { useFriendsProgress } from "@/features/friends/hooks/useFriends";
import Avatar from "@/features/friends/components/Avatar";
import { LEAGUE_META } from "@/features/leaderboard/utils/leagueMeta";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

export default function FriendsProgressList() {
  const { data, isLoading, isError } = useFriendsProgress();

  if (isLoading) return <Skeleton />;
  if (isError) {
    return (
      <p style={{ fontSize: 13, color: "#9CA3AF", margin: 0 }}>
        Couldn&apos;t load friend progress right now.
      </p>
    );
  }
  if (!data || data.length === 0) {
    return (
      <p
        style={{
          fontSize: 13,
          color: "#6B7280",
          margin: 0,
          lineHeight: 1.55,
          padding: "10px 4px",
        }}
      >
        No friends yet. Send a request above to start comparing progress.
      </p>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {data.map((friend, index) => {
        // Pull league tone defensively: backend can return an unknown league
        // value (or omit it entirely). Falling through to BRONZE keeps the
        // row renderable instead of crashing the entire list.
        const meta = LEAGUE_META[friend.league] ?? LEAGUE_META.BRONZE;
        const leagueBg = meta?.bg ?? "rgba(11,11,15,0.04)";
        const leagueFg = meta?.fg ?? "#52525B";
        const leagueLabel = meta?.label ?? "—";
        const name = friend.displayName ?? friend.username ?? "Unknown";
        const xp = friend.xp ?? 0;
        const level = friend.level ?? 1;
        const streak = friend.streak ?? 0;
        const completedLessons = friend.completedLessons ?? 0;
        return (
          <div
            key={`friend-${friend.id || friend.username || "anon"}-${index}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 14px",
              background: "#fff",
              border: "1px solid rgba(11,11,15,0.06)",
              borderRadius: 12,
            }}
          >
            <Avatar
              username={friend.username}
              displayName={friend.displayName}
              avatarUrl={friend.avatarUrl}
              size={40}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                {name}
                <span
                  style={{
                    ...MONO,
                    fontSize: 10,
                    padding: "2px 7px",
                    borderRadius: 999,
                    background: leagueBg,
                    color: leagueFg,
                    letterSpacing: "0.06em",
                  }}
                >
                  {leagueLabel}
                </span>
              </div>
              <div style={{ ...MONO, fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>
                @{friend.username ?? "unknown"} · L{level}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                flexShrink: 0,
              }}
            >
              <Stat label="XP" value={xp.toLocaleString()} />
              <Stat label="Lessons" value={String(completedLessons)} />
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  ...MONO,
                  fontSize: 12,
                  color: streak > 0 ? "#DC2626" : "#9CA3AF",
                }}
                title={`${streak} day streak`}
              >
                <Flame size={12} strokeWidth={2} />
                {streak}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: "#0B0B0F" }}>{value}</span>
      <span style={{ ...MONO, fontSize: 10, color: "#9CA3AF", letterSpacing: "0.04em" }}>
        {label}
      </span>
    </div>
  );
}

function Skeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 64,
            borderRadius: 12,
            background: "rgba(11,11,15,0.04)",
            animation: "pulse 1.6s ease-in-out infinite",
          }}
        />
      ))}
    </div>
  );
}
