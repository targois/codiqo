"use client";

import { Clock, UserPlus, Users } from "lucide-react";
import type { CollaborativeChallenge } from "@/features/collaborative-challenges/types";
import ParticipantBar from "@/features/collaborative-challenges/components/ParticipantBar";
import { deadlineLabel } from "@/features/collaborative-challenges/utils/deadline";
import { useJoinCollaborativeChallenge } from "@/features/collaborative-challenges/hooks/useCollaborativeChallenges";
import { showErrorToast, showSuccessToast } from "@/shared/ui/toast";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  challenge: CollaborativeChallenge;
  /** True when the current user is one of the participants. */
  participating?: boolean;
}

export default function CollaborativeChallengeCard({ challenge, participating }: Props) {
  const join = useJoinCollaborativeChallenge();
  // Defensive locals — the API adapter already normalizes, but stale-build /
  // hot-reload edge cases can hand us a payload with missing numeric fields.
  const currentXp = challenge.currentXp ?? 0;
  const xpGoal = challenge.xpGoal ?? 0;
  const participants = challenge.participants ?? [];
  const percent = Math.min(
    100,
    Math.round((currentXp / Math.max(xpGoal, 1)) * 100),
  );
  const completed = challenge.status === "COMPLETED";
  const expired = challenge.status === "EXPIRED";

  function handleJoin() {
    join.mutate(
      { challengeId: challenge.id },
      {
        onSuccess: () => showSuccessToast(`Joined "${challenge.title}"`),
        onError: (err) => showErrorToast(err, "Couldn't join the challenge."),
      },
    );
  }

  return (
    <article
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 18,
        padding: "20px 22px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em" }}>
              {challenge.title}
            </span>
            {completed && <StatusChip tone="success">Completed</StatusChip>}
            {expired && <StatusChip tone="muted">Ended</StatusChip>}
          </div>
          {challenge.description && (
            <p style={{ margin: 0, fontSize: 13, color: "#52525B", lineHeight: 1.55 }}>
              {challenge.description}
            </p>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <span
            style={{
              ...MONO,
              fontSize: 11,
              color: expired ? "#DC2626" : "#52525B",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Clock size={11} strokeWidth={1.8} />
            {deadlineLabel(challenge.expiresAt)}
          </span>
          <span
            style={{
              ...MONO,
              fontSize: 11,
              color: "#9CA3AF",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Users size={11} strokeWidth={1.8} />
            {participants.length} in
          </span>
        </div>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            ...MONO,
            fontSize: 11,
            color: "#52525B",
            letterSpacing: "0.04em",
          }}
        >
          <span>
            {currentXp.toLocaleString()} / {xpGoal.toLocaleString()} XP
          </span>
          <span style={{ color: percent >= 100 ? "#65A30D" : "#9CA3AF" }}>{percent}%</span>
        </div>
        <ParticipantBar participants={participants} xpGoal={xpGoal} />
      </div>

      {!completed && !expired && !participating && (
        <button
          onClick={handleJoin}
          disabled={join.isPending}
          style={{
            alignSelf: "flex-start",
            height: 38,
            padding: "0 16px",
            borderRadius: 10,
            border: "none",
            background: "#0B0B0F",
            color: "#fff",
            fontSize: 13,
            fontWeight: 500,
            fontFamily: "inherit",
            cursor: join.isPending ? "not-allowed" : "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            opacity: join.isPending ? 0.7 : 1,
          }}
        >
          <UserPlus size={14} strokeWidth={2} />
          {join.isPending ? "Joining…" : "Join challenge"}
        </button>
      )}
    </article>
  );
}

function StatusChip({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "success" | "muted";
}) {
  const fg = tone === "success" ? "#65A30D" : "#9CA3AF";
  const bg = tone === "success" ? "rgba(190,242,100,0.14)" : "rgba(11,11,15,0.04)";
  return (
    <span
      style={{
        ...MONO,
        fontSize: 10,
        padding: "2px 8px",
        borderRadius: 999,
        background: bg,
        color: fg,
        letterSpacing: "0.06em",
      }}
    >
      {children}
    </span>
  );
}
