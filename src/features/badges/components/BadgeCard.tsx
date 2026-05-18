"use client";

import type { Badge } from "@/features/badges/types";
import { iconForKey } from "@/features/badges/utils/iconMap";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  badge: Badge;
}

// A single earned badge. Locked/placeholder visuals live in `BadgeGrid`
// because the contract only returns badges the user has actually unlocked.
export default function BadgeCard({ badge }: Props) {
  const Icon = iconForKey(badge.iconKey);
  const unseen = !badge.isSeen;

  return (
    <div
      style={{
        position: "relative",
        background: "#0B0B0F",
        backgroundImage:
          "radial-gradient(260px 180px at 110% 110%, rgba(190,242,100,0.18), transparent 60%), radial-gradient(220px 160px at -10% -10%, rgba(79,70,229,0.22), transparent 60%)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 18,
        padding: "20px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        color: "#fff",
        minHeight: 168,
      }}
    >
      {unseen && (
        <span
          aria-label="New badge"
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 8,
            height: 8,
            borderRadius: 999,
            background: "#BEF264",
            boxShadow: "0 0 0 4px rgba(190,242,100,0.18)",
          }}
        />
      )}

      <span
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: "rgba(190,242,100,0.12)",
          border: "1px solid rgba(190,242,100,0.22)",
          display: "grid",
          placeItems: "center",
          color: "#BEF264",
        }}
      >
        <Icon size={22} strokeWidth={1.8} />
      </span>

      <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: "auto" }}>
        <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}>
          {badge.title}
        </div>
        <div
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.5,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {badge.description}
        </div>
        <div style={{ ...MONO, fontSize: 10.5, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>
          {new Date(badge.unlockedAt).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      </div>
    </div>
  );
}
