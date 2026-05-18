"use client";

import { useRecommendations } from "@/features/recommendations/hooks/useRecommendations";
import RecommendationCard from "@/features/recommendations/components/RecommendationCard";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  /** Hide the section entirely when there's nothing to recommend. */
  hideWhenEmpty?: boolean;
  title?: string;
}

export default function RecommendationsList({ hideWhenEmpty, title = "FOR YOU" }: Props) {
  const { data, isLoading, isError } = useRecommendations();

  if (hideWhenEmpty && (!data || data.recommendations.length === 0) && !isLoading) {
    return null;
  }

  return (
    <section
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 20,
        padding: "20px 22px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.08em" }}>
          {title}
        </div>
        {data && data.recommendations.length > 0 && (
          <div style={{ ...MONO, fontSize: 11, color: "#9CA3AF" }}>
            {data.recommendations.length} suggested
          </div>
        )}
      </header>

      {isLoading && <Skeleton />}
      {isError && (
        <p style={{ fontSize: 13, color: "#9CA3AF", margin: 0 }}>
          Couldn&apos;t load recommendations right now.
        </p>
      )}
      {data && data.recommendations.length === 0 && (
        <p style={{ fontSize: 13, color: "#6B7280", margin: 0, lineHeight: 1.55 }}>
          No suggestions yet — finish a lesson and your next step will appear here.
        </p>
      )}
      {data && data.recommendations.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {data.recommendations.map((rec) => (
            <RecommendationCard
              key={`${rec.type}-${rec.lessonId}-${rec.skill}`}
              recommendation={rec}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function Skeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {Array.from({ length: 2 }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 72,
            borderRadius: 14,
            background: "rgba(11,11,15,0.04)",
            animation: "pulse 1.6s ease-in-out infinite",
          }}
        />
      ))}
    </div>
  );
}
