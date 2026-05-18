"use client";

import type { ForYouOnboarding, ForYouUser } from "@/features/for-you/types";
import { useBreakpoint } from "@/shared/lib/useBreakpoint";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

interface Props {
  user: ForYouUser;
  onboarding: ForYouOnboarding | null;
}

export default function ForYouHeader({ user, onboarding }: Props) {
  // The selected language affects the curriculum elsewhere — it's intentionally
  // not surfaced in the header copy yet.
  void onboarding;

  const { isMobile } = useBreakpoint();
  const displayName = user.displayName ?? user.username;

  return (
    <section
      style={{
        display: "flex",
        // Stack greeting + stat pills on mobile so neither has to share a
        // 375px row with the other.
        flexDirection: isMobile ? "column" : "row",
        justifyContent: "space-between",
        alignItems: isMobile ? "flex-start" : "flex-end",
        gap: isMobile ? 18 : 24,
      }}
    >
      <div>
        <div
          style={{
            ...MONO,
            fontSize: 12,
            color: "#6B7280",
            marginBottom: 8,
            letterSpacing: "0.04em",
          }}
        >
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </div>
        <h1
          style={{
            margin: 0,
            // Drop from 38px → 28px on mobile; still the strongest type on
            // the page but no longer wraps awkwardly past 5 words.
            fontSize: isMobile ? 28 : 38,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          {getGreeting()}, {displayName}.
        </h1>
        <p style={{ marginTop: 8, marginBottom: 0, fontSize: isMobile ? 14 : 15, color: "#52525B", lineHeight: 1.5 }}>
          {user.streak > 0 ? (
            <>
              You&apos;re on a{" "}
              <strong style={{ color: "#0B0B0F" }}>{user.streak}-day streak</strong>.{" "}
              Twenty minutes more keeps it alive.
            </>
          ) : (
            <>Start your first lesson today and begin your streak.</>
          )}
        </p>
      </div>

      {/* Stat pills — on mobile they sit on their own row at full width so the
          values stay readable instead of getting squeezed. */}
      <div
        style={{
          display: "flex",
          gap: 10,
          flexShrink: 0,
          width: isMobile ? "100%" : undefined,
        }}
      >
        <StatPill
          icon={<StreakIcon />}
          label="Streak"
          value={String(user.streak)}
          unit="days"
          accent="amber"
          fullWidth={isMobile}
        />
        <StatPill
          icon={<XpIcon />}
          label="XP Total"
          value={String(user.xp)}
          accent="lime"
          fullWidth={isMobile}
        />
      </div>
    </section>
  );
}

type Accent = "amber" | "lime";

const accentStyles: Record<Accent, { gradient: string; ring: string; iconColor: string }> = {
  amber: {
    gradient:
      "linear-gradient(140deg, rgba(251,191,36,0.18) 0%, rgba(251,191,36,0.04) 100%)",
    ring: "rgba(251,191,36,0.22)",
    iconColor: "#0B0B0F",
  },
  lime: {
    gradient:
      "linear-gradient(140deg, rgba(190,242,100,0.22) 0%, rgba(190,242,100,0.04) 100%)",
    ring: "rgba(190,242,100,0.30)",
    iconColor: "#0B0B0F",
  },
};

function StatPill({
  icon,
  label,
  value,
  unit,
  accent,
  fullWidth,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  // Optional — not every pill carries a denominator (e.g. "XP Total" alone).
  unit?: string;
  accent: Accent;
  fullWidth?: boolean;
}) {
  const a = accentStyles[accent];
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 16px 12px 12px",
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 14,
        minWidth: fullWidth ? 0 : 156,
        flex: fullWidth ? 1 : "0 0 auto",
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.6) inset, 0 1px 2px rgba(11,11,15,0.04)",
        overflow: "hidden",
      }}
    >
      {/* Glassy accent layer behind the icon */}
      <span
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          display: "grid",
          placeItems: "center",
          color: a.iconColor,
          flexShrink: 0,
          background: a.gradient,
          border: `1px solid ${a.ring}`,
          boxShadow: "0 1px 0 rgba(255,255,255,0.7) inset",
        }}
      >
        {icon}
      </span>
      <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <span
          style={{
            ...MONO,
            fontSize: 10.5,
            color: "#9CA3AF",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#0B0B0F",
            }}
          >
            {value}
          </span>
          {unit && (
            <span style={{ ...MONO, fontSize: 11, color: "#9CA3AF" }}>{unit}</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Icons ──────────────────────────────────────────────
   All monochrome line icons sized at 16px. The accent colour
   comes from the surrounding container, not the icon itself —
   keeps the system feeling unified rather than candy-coloured. */

function StreakIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3c1.5 3 4 4.5 4 8a4 4 0 1 1-8 0c0-1.5.6-2.7 1.5-3.5C10.5 6 11 5 12 3z" />
      <path d="M12 14c1 .8 1.5 1.7 1.5 2.5a1.5 1.5 0 1 1-3 0c0-.8.5-1.7 1.5-2.5z" />
    </svg>
  );
}

function XpIcon() {
  // Minimal sparkle — the AI-tool aesthetic (Raycast, Linear).
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 3l1.6 4.6L17 9l-4.4 1.4L11 15l-1.6-4.6L5 9l4.4-1.4L11 3z" />
      <path d="M18 14l.6 1.6L20 16l-1.4.6L18 18l-.6-1.4L16 16l1.4-.4L18 14z" />
    </svg>
  );
}
