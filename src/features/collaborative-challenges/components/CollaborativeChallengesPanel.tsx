"use client";

import { useMemo } from "react";
import { useCollaborativeChallenges } from "@/features/collaborative-challenges/hooks/useCollaborativeChallenges";
import CollaborativeChallengeCard from "@/features/collaborative-challenges/components/CollaborativeChallengeCard";
import CreateChallengeForm from "@/features/collaborative-challenges/components/CreateChallengeForm";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  /** Username of the current user — used to highlight the "participating" state on cards. */
  currentUsername: string;
}

export default function CollaborativeChallengesPanel({ currentUsername }: Props) {
  const { data, isLoading, isError } = useCollaborativeChallenges();

  const { active, completed } = useMemo(() => {
    const rows = data ?? [];
    return {
      active: rows.filter((r) => r.status === "ACTIVE"),
      completed: rows.filter((r) => r.status !== "ACTIVE"),
    };
  }, [data]);

  return (
    <section
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 20,
        padding: "22px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
        <div>
          <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.08em" }}>
            COLLABORATIVE CHALLENGES
          </div>
          <h2
            style={{
              margin: "6px 0 0",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "-0.015em",
            }}
          >
            Grind together, finish together
          </h2>
        </div>
      </header>

      <CreateChallengeForm />

      {isLoading && <Skeleton />}
      {isError && (
        <p style={{ fontSize: 13, color: "#9CA3AF", margin: 0 }}>
          Couldn&apos;t load challenges right now.
        </p>
      )}

      {!isLoading && active.length === 0 && completed.length === 0 && (
        <p style={{ fontSize: 13, color: "#6B7280", margin: 0, lineHeight: 1.55 }}>
          No collaborative challenges yet. Start one to set a shared XP target with friends.
        </p>
      )}

      {active.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <SectionLabel>ACTIVE</SectionLabel>
          {active.map((c) => (
            <CollaborativeChallengeCard
              key={c.id}
              challenge={c}
              participating={isParticipant(c, currentUsername)}
            />
          ))}
        </div>
      )}

      {completed.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <SectionLabel>FINISHED</SectionLabel>
          {completed.map((c) => (
            <CollaborativeChallengeCard
              key={c.id}
              challenge={c}
              participating={isParticipant(c, currentUsername)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function isParticipant(
  challenge: { participants: Array<{ username: string }> },
  username: string,
): boolean {
  return challenge.participants.some((p) => p.username === username);
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ ...MONO, fontSize: 10.5, color: "#9CA3AF", letterSpacing: "0.08em" }}>
      {children}
    </div>
  );
}

function Skeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {Array.from({ length: 2 }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 168,
            borderRadius: 18,
            background: "rgba(11,11,15,0.04)",
            animation: "pulse 1.6s ease-in-out infinite",
          }}
        />
      ))}
    </div>
  );
}
