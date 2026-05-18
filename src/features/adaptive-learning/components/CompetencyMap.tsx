"use client";

import { useMemo } from "react";
import { useSkillMastery } from "@/features/adaptive-learning/hooks/useSkillMastery";
import SkillCard from "@/features/adaptive-learning/components/SkillCard";
import { SKILL_META, masteryLevel } from "@/features/adaptive-learning/utils/skillMeta";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

export default function CompetencyMap() {
  const { data, isLoading, isError } = useSkillMastery();

  const sorted = useMemo(() => {
    if (!data) return [];
    // Surface strongest skills first — gives the user a "you got this"
    // moment at the top, then weak skills become the natural next read.
    return [...data].sort(
      (a, b) =>
        b.masteryScore * b.confidenceLevel - a.masteryScore * a.confidenceLevel,
    );
  }, [data]);

  const summary = useMemo(() => buildSummary(data ?? []), [data]);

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
      <header style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.08em" }}>
          COMPETENCY MAP
        </div>
        <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em" }}>
          {summary.headline}
        </div>
        {summary.subline && (
          <div style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.5 }}>
            {summary.subline}
          </div>
        )}
      </header>

      {isLoading && <Skeleton />}
      {isError && (
        <p style={{ fontSize: 13, color: "#9CA3AF", margin: 0 }}>
          Couldn&apos;t load your skill map right now.
        </p>
      )}
      {data && data.length === 0 && (
        <EmptyState />
      )}
      {data && data.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 12,
          }}
        >
          {sorted.map((m) => (
            <SkillCard key={m.skillTag} mastery={m} />
          ))}
        </div>
      )}
    </section>
  );
}

function buildSummary(
  rows: Array<{ skillTag: keyof typeof SKILL_META; masteryScore: number; confidenceLevel: number }>,
): { headline: string; subline: string | null } {
  if (rows.length === 0) {
    return { headline: "Start practicing to grow your map", subline: null };
  }

  const labeled = rows.map((r) => ({
    label: SKILL_META[r.skillTag].label,
    level: masteryLevel(r.masteryScore, r.confidenceLevel),
  }));

  const strongest = labeled.find((r) => r.level === "mastered" || r.level === "strong");
  const weakest = labeled.find((r) => r.level === "needs-practice");

  if (strongest && weakest) {
    return {
      headline: `Strong in ${strongest.label} — ${weakest.label} needs practice`,
      subline: `${rows.length} skill${rows.length === 1 ? "" : "s"} tracked across your practice.`,
    };
  }
  if (strongest) {
    return {
      headline: `Strong in ${strongest.label}`,
      subline: "Keep ranging into new topics to build a broader map.",
    };
  }
  if (weakest) {
    return {
      headline: `${weakest.label} needs practice`,
      subline: "Keep going — confidence climbs fast with a few more attempts.",
    };
  }
  return {
    headline: "Your skills are improving",
    subline: `${rows.length} skill${rows.length === 1 ? "" : "s"} tracked so far.`,
  };
}

function Skeleton() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 12,
      }}
    >
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 108,
            borderRadius: 16,
            background: "rgba(11,11,15,0.04)",
            animation: "pulse 1.6s ease-in-out infinite",
          }}
        />
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <p style={{ margin: 0, fontSize: 13, color: "#6B7280", lineHeight: 1.55 }}>
      No skill attempts recorded yet. Finish a lesson or daily challenge and your
      mastery will appear here.
    </p>
  );
}
