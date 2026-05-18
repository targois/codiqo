"use client";

import { toast } from "sonner";
import type { BadgeNotification } from "@/features/badges/types";
import { iconForKey } from "@/features/badges/utils/iconMap";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

// Custom sonner toast for badge unlocks. Uses the same dark/lime aesthetic
// as the lesson and challenge success cards so the unlock feels native.
export function showBadgeUnlockToast(badge: BadgeNotification): void {
  const Icon = iconForKey(badge.iconKey);

  toast.custom(
    (id) => (
      <div
        style={{
          background: "#0B0B0F",
          backgroundImage:
            "radial-gradient(220px 140px at 110% 110%, rgba(190,242,100,0.22), transparent 60%), radial-gradient(220px 140px at -10% -10%, rgba(79,70,229,0.18), transparent 60%)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 16,
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          color: "#fff",
          minWidth: 320,
          boxShadow: "0 12px 32px -12px rgba(0,0,0,0.6)",
        }}
        onClick={() => toast.dismiss(id)}
      >
        <span
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: "rgba(190,242,100,0.15)",
            border: "1px solid rgba(190,242,100,0.28)",
            display: "grid",
            placeItems: "center",
            color: "#BEF264",
            flexShrink: 0,
          }}
        >
          <Icon size={20} strokeWidth={1.8} />
        </span>
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              ...MONO,
              fontSize: 10.5,
              color: "#BEF264",
              letterSpacing: "0.08em",
            }}
          >
            BADGE UNLOCKED
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              marginTop: 2,
            }}
          >
            {badge.title}
          </div>
        </div>
      </div>
    ),
    { duration: 5000 },
  );
}
