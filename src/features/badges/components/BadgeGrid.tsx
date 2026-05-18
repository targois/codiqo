"use client";

import { Award } from "lucide-react";
import { useBadges } from "@/features/badges/hooks/useBadges";
import BadgeCard from "@/features/badges/components/BadgeCard";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

export default function BadgeGrid() {
  const { data, isLoading, isError } = useBadges();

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
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.08em" }}>
          ACHIEVEMENTS
        </div>
        {data && data.length > 0 && (
          <div style={{ ...MONO, fontSize: 11, color: "#9CA3AF" }}>
            {data.length} unlocked
          </div>
        )}
      </header>

      {isLoading && <Skeleton />}
      {isError && (
        <p style={{ fontSize: 13, color: "#9CA3AF", margin: 0 }}>
          Couldn&apos;t load badges right now.
        </p>
      )}
      {data && data.length === 0 && <EmptyState />}
      {data && data.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 12,
          }}
        >
          {data.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} />
          ))}
        </div>
      )}
    </section>
  );
}

function Skeleton() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: 12,
      }}
    >
      {Array.from({ length: 3 }).map((_, i) => (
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

function EmptyState() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "18px 4px",
        color: "#6B7280",
      }}
    >
      <span
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: "rgba(11,11,15,0.04)",
          display: "grid",
          placeItems: "center",
          color: "#A1A1AA",
        }}
      >
        <Award size={22} strokeWidth={1.6} />
      </span>
      <div>
        <div style={{ fontSize: 14, fontWeight: 500, color: "#0B0B0F" }}>
          No badges yet
        </div>
        <div style={{ fontSize: 13, color: "#9CA3AF", marginTop: 2 }}>
          Keep practicing — unlocks land as you master each skill.
        </div>
      </div>
    </div>
  );
}
