import type { ForYouOnboarding, ForYouUser } from "@/features/for-you/types";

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
  const lang = onboarding?.selectedLanguage ?? null;
  const displayName = user.displayName ?? user.username;

  return (
    <section
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 24,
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
            fontSize: 38,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          {getGreeting()}, {displayName}.
        </h1>
        <p style={{ marginTop: 8, marginBottom: 0, fontSize: 15, color: "#52525B", lineHeight: 1.5 }}>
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

      {/* Stat pills */}
      <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
        <StatPill
          icon={<FlameIcon />}
          label="Streak"
          value={String(user.streak)}
          unit="days"
          tone="warm"
        />
        <StatPill
          icon={<StarIcon />}
          label="XP today"
          value={String(user.xp)}
          unit="/ 60"
          tone="cool"
        />
        <StatPill
          icon={<TrophyIcon />}
          label="Level"
          value={String(user.level)}
          unit={`next: ${user.level + 1}`}
          tone="violet"
        />
      </div>
    </section>
  );
}

type Tone = "warm" | "cool" | "violet";

const tones: Record<Tone, { bg: string; fg: string }> = {
  warm:   { bg: "rgba(251,191,36,0.12)",  fg: "#92400E" },
  cool:   { bg: "rgba(34,211,238,0.12)",  fg: "#0E7490" },
  violet: { bg: "rgba(79,70,229,0.10)",   fg: "#3730A3" },
};

function StatPill({
  icon,
  label,
  value,
  unit,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  tone: Tone;
}) {
  const t = tones[tone];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 14px 10px 12px",
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 14,
        minWidth: 140,
      }}
    >
      <span
        style={{
          width: 30,
          height: 30,
          borderRadius: 9,
          display: "grid",
          placeItems: "center",
          background: t.bg,
          color: t.fg,
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.04em" }}>{label}</span>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>{value}</span>
          <span style={{ ...MONO, fontSize: 11.5, color: "#9CA3AF" }}>{unit}</span>
        </div>
      </div>
    </div>
  );
}

function FlameIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2c0 5-5 6-5 11a5 5 0 0 0 10 0c0-3-2-5-3-7-1-2 0-4-2-4zm-3 13a3 3 0 0 0 6 0c0-2-2-2-2-4 0 2-4 2-4 4z"/></svg>;
}
function StarIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
}
function TrophyIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M17 4h3v3a3 3 0 0 1-3 3"/><path d="M7 4H4v3a3 3 0 0 0 3 3"/></svg>;
}
