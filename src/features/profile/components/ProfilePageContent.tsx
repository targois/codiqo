"use client";

import { useRouter } from "next/navigation";
import { logout } from "@/features/profile/api/profileApi";
import { removeToken } from "@/shared/lib/token";
import { showSuccessToast } from "@/shared/ui/toast";
import ForYouSidebar, { LANG_META } from "@/features/for-you/components/ForYouSidebar";
import type { ProfileData } from "@/features/profile/types";
import type { ForYouUser } from "@/features/for-you/types";
import CompetencyMap from "@/features/adaptive-learning/components/CompetencyMap";
import BadgeGrid from "@/features/badges/components/BadgeGrid";
import RecommendationsList from "@/features/recommendations/components/RecommendationsList";
import ReviewQueue from "@/features/reviews/components/ReviewQueue";
import FriendsPanel from "@/features/friends/components/FriendsPanel";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  profile: ProfileData;
}

export default function ProfilePageContent({ profile }: Props) {
  const router = useRouter();
  const displayName = profile.displayName ?? profile.username;
  const avatarLetter = displayName.charAt(0).toUpperCase();

  const sidebarUser: ForYouUser = {
    username: profile.username,
    displayName: profile.displayName,
    xp: profile.xp,
    level: profile.level,
    streak: profile.streak,
  };

  async function handleLogout() {
    try {
      await logout();
    } catch {
      // ignore server errors
    } finally {
      removeToken();
      showSuccessToast("Signed out successfully");
      router.push("/login");
    }
  }

  const memberSince = new Date(profile.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const lang = profile.selectedLanguage ? (LANG_META[profile.selectedLanguage] ?? null) : null;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "260px 1fr",
        height: "100vh",
        overflow: "hidden",
        background: "#FAFAF7",
        color: "#0B0B0F",
      }}
    >
      <ForYouSidebar user={sidebarUser} tracks={[]} activePage="profile" />

      <main
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          overflowY: "auto",
          padding: "40px 48px",
        }}
      >
        <div style={{ maxWidth: 760, width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>

          {/* Page title */}
          <div>
            <div style={{ ...MONO, fontSize: 11, color: "#9CA3AF", letterSpacing: "0.08em", marginBottom: 6 }}>
              YOUR PROFILE
            </div>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em" }}>
              Account overview
            </h1>
          </div>

          {/* Hero card */}
          <div
            style={{
              background: "#0B0B0F",
              backgroundImage:
                "radial-gradient(900px 500px at 120% 110%, rgba(79,70,229,0.55), transparent 60%), radial-gradient(700px 400px at -10% -10%, rgba(190,242,100,0.10), transparent 60%)",
              borderRadius: 24,
              padding: "32px 36px",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            {/* Avatar */}
            <span
              style={{
                width: 64,
                height: 64,
                borderRadius: 999,
                background: "linear-gradient(135deg, #4F46E5, #BEF264)",
                display: "grid",
                placeItems: "center",
                color: "#fff",
                fontWeight: 700,
                fontSize: 26,
                flexShrink: 0,
              }}
            >
              {avatarLetter}
            </span>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1.1 }}>
                {displayName}
              </div>
              <div style={{ ...MONO, fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
                {profile.email}
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  marginTop: 12,
                  padding: "5px 12px",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 999,
                  fontSize: 13,
                  ...MONO,
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                Level {profile.level}
                <span style={{ color: "rgba(255,255,255,0.3)" }}>·</span>
                {profile.xp.toLocaleString()} XP
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            <StatCard icon={<FlameIcon />} label="Streak" value={String(profile.streak)} unit="days" tone="warm" />
            <StatCard icon={<StarIcon />} label="Total XP" value={profile.xp.toLocaleString()} unit="xp" tone="cool" />
            <StatCard icon={<CheckIcon />} label="Lessons" value={String(profile.completedLessons)} unit="done" tone="violet" />
            <StatCard icon={<TrophyIcon />} label="Level" value={String(profile.level)} unit={`next: ${profile.level + 1}`} tone="warm" />
          </div>

          {/* Language + account info */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

            {/* Current language */}
            <div
              style={{
                background: "#fff",
                border: "1px solid rgba(11,11,15,0.06)",
                borderRadius: 16,
                padding: "20px 22px",
              }}
            >
              <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.06em", marginBottom: 14 }}>
                LEARNING
              </div>
              {lang ? (
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: lang.color,
                      display: "grid",
                      placeItems: "center",
                      ...MONO,
                      fontWeight: 700,
                      fontSize: 11,
                      color: lang.color === "#F7DF1E" ? "#0B0B0F" : "#fff",
                      flexShrink: 0,
                    }}
                  >
                    {lang.name.slice(0, 2)}
                  </span>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 600 }}>{lang.name}</div>
                    <div style={{ ...MONO, fontSize: 11, color: "#6B7280", marginTop: 2 }}>
                      Current track
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ fontSize: 14, color: "#9CA3AF" }}>No language selected yet</div>
              )}
            </div>

            {/* Account info */}
            <div
              style={{
                background: "#fff",
                border: "1px solid rgba(11,11,15,0.06)",
                borderRadius: 16,
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.06em" }}>
                ACCOUNT
              </div>
              <InfoRow label="Member since" value={memberSince} />
              <InfoRow
                label="Onboarding"
                value={profile.isOnboardingComplete ? "Completed" : "Not started"}
                valueColor={profile.isOnboardingComplete ? "#16A34A" : "#9CA3AF"}
              />
              <InfoRow label="Username" value={`@${profile.username}`} mono />
            </div>
          </div>

          {/* Competency & Achievements — adaptive learning surfaces */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 4 }}>
            <div>
              <div style={{ ...MONO, fontSize: 11, color: "#9CA3AF", letterSpacing: "0.08em", marginBottom: 6 }}>
                COMPETENCY & ACHIEVEMENTS
              </div>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: "-0.015em" }}>
                Where you stand
              </h2>
            </div>
            <CompetencyMap />
            <ReviewQueue hideWhenEmpty />
            <RecommendationsList hideWhenEmpty title="SUGGESTED NEXT" />
            <BadgeGrid />
            <FriendsPanel />
          </div>

          {/* Logout */}
          <div style={{ paddingTop: 8 }}>
            <button
              onClick={handleLogout}
              style={{
                height: 46,
                padding: "0 24px",
                border: "1px solid rgba(239,68,68,0.2)",
                borderRadius: 12,
                background: "rgba(239,68,68,0.04)",
                color: "#DC2626",
                fontFamily: "inherit",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <LogOutIcon />
              Sign out
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}

/* ─── Sub-components ─────────────────────────────────── */

type Tone = "warm" | "cool" | "violet";

const TONES: Record<Tone, { bg: string; fg: string }> = {
  warm:   { bg: "rgba(251,191,36,0.12)",  fg: "#92400E" },
  cool:   { bg: "rgba(34,211,238,0.12)",  fg: "#0E7490" },
  violet: { bg: "rgba(79,70,229,0.10)",   fg: "#3730A3" },
};

function StatCard({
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
  const t = TONES[tone];
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 14,
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <span
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          display: "grid",
          placeItems: "center",
          background: t.bg,
          color: t.fg,
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <div>
        <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.04em" }}>{label}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
          <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>{value}</span>
          <span style={{ ...MONO, fontSize: 11, color: "#9CA3AF" }}>{unit}</span>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  valueColor,
  mono,
}: {
  label: string;
  value: string;
  valueColor?: string;
  mono?: boolean;
}) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 13, color: "#6B7280" }}>{label}</span>
      <span
        style={{
          fontSize: 13,
          fontWeight: 500,
          color: valueColor ?? "#0B0B0F",
          ...(mono ? MONO : {}),
        }}
      >
        {value}
      </span>
    </div>
  );
}

/* ─── Icons ──────────────────────────────────────────── */

function FlameIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2c0 5-5 6-5 11a5 5 0 0 0 10 0c0-3-2-5-3-7-1-2 0-4-2-4zm-3 13a3 3 0 0 0 6 0c0-2-2-2-2-4 0 2-4 2-4 4z"/></svg>;
}
function StarIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
}
function CheckIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
}
function TrophyIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M17 4h3v3a3 3 0 0 1-3 3"/><path d="M7 4H4v3a3 3 0 0 0 3 3"/></svg>;
}
function LogOutIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
}
