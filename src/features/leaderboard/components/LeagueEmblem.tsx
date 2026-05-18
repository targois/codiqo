"use client";

import type { League } from "@/features/leaderboard/types";
import { LEAGUE_META } from "@/features/leaderboard/utils/leagueMeta";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  league: League;
  size?: number;
}

// A flat, premium emblem — concentric rings + the league's two-letter
// shortcode. No esports-cup iconography; the aesthetic stays calm.
export default function LeagueEmblem({ league, size = 80 }: Props) {
  const meta = LEAGUE_META[league];
  return (
    <span
      aria-label={`${meta.label} league`}
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        display: "grid",
        placeItems: "center",
        background: meta.bg,
        border: `1px solid ${meta.fg}33`,
        color: meta.fg,
        position: "relative",
        flexShrink: 0,
      }}
    >
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 6,
          borderRadius: 999,
          border: `1px dashed ${meta.fg}40`,
        }}
      />
      <span
        style={{
          ...MONO,
          fontSize: Math.round(size * 0.28),
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        {meta.short}
      </span>
    </span>
  );
}
