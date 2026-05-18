"use client";

import type { CollaborativeParticipant } from "@/features/collaborative-challenges/types";
import { avatarHue } from "@/features/friends/utils/avatar";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  participants: CollaborativeParticipant[];
  xpGoal: number;
}

// Segmented bar — each participant gets a slice proportional to their XP
// contribution. The slices are colored by stable hue per username so the
// same friend always reads as the same color across challenges.
export default function ParticipantBar({ participants, xpGoal }: Props) {
  const safeTarget = Math.max(xpGoal, 1);
  const contributed = participants.reduce((sum, p) => sum + p.xpContributed, 0);
  const remainingPercent = Math.max(0, 1 - contributed / safeTarget);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          display: "flex",
          height: 10,
          borderRadius: 999,
          overflow: "hidden",
          background: "rgba(11,11,15,0.06)",
        }}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={xpGoal}
        aria-valuenow={contributed}
      >
        {participants.map((p, index) => {
          const share = p.xpContributed / safeTarget;
          if (share <= 0) return null;
          return (
            <span
              // `||` (not `??`) so empty-string ids/usernames also fall through
              // to the composite; trailing `-${index}` guarantees uniqueness.
              key={`bar-${p.userId || p.username || "p"}-${index}`}
              title={`${p.displayName || p.username || "Member"} · ${p.xpContributed} XP`}
              style={{
                width: `${share * 100}%`,
                background: avatarHue(p.username),
                borderRight: "1px solid rgba(11,11,15,0.08)",
              }}
            />
          );
        })}
        <span style={{ width: `${remainingPercent * 100}%` }} />
      </div>

      {/* Legend */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {participants.map((p, index) => (
          <span
            key={`legend-${p.userId || p.username || "p"}-${index}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              ...MONO,
              fontSize: 11,
              color: "#52525B",
              padding: "3px 9px",
              borderRadius: 999,
              background: "rgba(11,11,15,0.04)",
            }}
          >
            <span
              aria-hidden
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: avatarHue(p.username),
                display: "inline-block",
              }}
            />
            {p.displayName ?? p.username}
            <span style={{ color: "#9CA3AF" }}>{p.xpContributed} XP</span>
          </span>
        ))}
      </div>
    </div>
  );
}
