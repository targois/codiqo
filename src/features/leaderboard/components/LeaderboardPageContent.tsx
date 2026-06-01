"use client";

import { useLeaderboard } from "@/features/leaderboard/hooks/useLeaderboard";
import { useBreakpoint } from "@/shared/lib/useBreakpoint";
import LeaderboardRow from "@/features/leaderboard/components/LeaderboardRow";
import LeagueEmblem from "@/features/leaderboard/components/LeagueEmblem";
import {
  LEAGUE_META,
  nextLeague,
  previousLeague,
  rowZone,
} from "@/features/leaderboard/utils/leagueMeta";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

export default function LeaderboardPageContent() {
  const { data, isLoading, isError } = useLeaderboard();
  const { isMobile, isMobileOrTablet } = useBreakpoint();

  return (
    <div
      style={{
        padding: isMobile
          ? "20px 16px 48px"
          : isMobileOrTablet
          ? "28px 24px 56px"
          : "32px 40px 64px",
        display: "flex",
        flexDirection: "column",
        gap: isMobile ? 16 : 22,
        maxWidth: 820,
        margin: "0 auto",
        width: "100%",
      }}
    >
      <div>
        <div
          style={{
            ...MONO,
            fontSize: 11,
            color: "#9CA3AF",
            letterSpacing: "0.08em",
            marginBottom: 6,
          }}
        >
          LEADERBOARD
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: isMobile ? 24 : 28,
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          This week&apos;s rankings
        </h1>
      </div>

      {isLoading && <Skeleton />}
      {isError && (
        <p style={{ fontSize: 14, color: "#9CA3AF", margin: 0 }}>
          Couldn&apos;t load the leaderboard right now.
        </p>
      )}
      {data && <LeaderboardBody data={data} isMobile={isMobile} />}
    </div>
  );
}

function LeaderboardBody({
  data,
  isMobile,
}: {
  data: ReturnType<typeof useLeaderboard>["data"] & object;
  isMobile: boolean;
}) {
  if (!data) return null;
  const meta = LEAGUE_META[data.league];
  const promoted = nextLeague(data.league);
  const demoted = previousLeague(data.league);
  const total = data.users.length;

  return (
    <>
      {/* League header — on mobile the rank block drops below the emblem +
          league name so each piece gets its own row instead of fighting for
          horizontal space. */}
      <section
        style={{
          background: "#0B0B0F",
          backgroundImage:
            "radial-gradient(900px 500px at 110% 110%, rgba(79,70,229,0.4), transparent 60%), radial-gradient(700px 400px at -10% -10%, rgba(190,242,100,0.10), transparent 60%)",
          borderRadius: isMobile ? 20 : 24,
          padding: isMobile ? "22px 22px" : "28px 32px",
          color: "#fff",
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "flex-start" : "center",
          gap: isMobile ? 18 : 22,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, minWidth: 0 }}>
          <LeagueEmblem league={data.league} size={isMobile ? 64 : 84} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                ...MONO,
                fontSize: 11,
                color: "rgba(255,255,255,0.55)",
                letterSpacing: "0.08em",
              }}
            >
              CURRENT LEAGUE
            </div>
            <div
              style={{
                fontSize: isMobile ? 22 : 28,
                fontWeight: 600,
                letterSpacing: "-0.025em",
                marginTop: 4,
              }}
            >
              {meta.label}
            </div>
            <div style={{ ...MONO, fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 6 }}>
              {meta.minXp.toLocaleString()}
              {meta.maxXp ? `–${meta.maxXp.toLocaleString()}` : "+"} XP
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "row" : "column",
            alignItems: isMobile ? "baseline" : "flex-end",
            justifyContent: isMobile ? "space-between" : "flex-start",
            gap: isMobile ? 12 : 4,
            width: isMobile ? "100%" : undefined,
            paddingTop: isMobile ? 6 : 0,
            borderTop: isMobile ? "1px solid rgba(255,255,255,0.08)" : undefined,
            marginLeft: isMobile ? 0 : "auto",
          }}
        >
          <div
            style={{
              ...MONO,
              fontSize: 11,
              color: "rgba(255,255,255,0.55)",
              letterSpacing: "0.08em",
            }}
          >
            YOUR RANK
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <div
              style={{
                fontSize: isMobile ? 30 : 36,
                fontWeight: 600,
                color: "#BEF264",
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              #{data.rank}
            </div>
            <div style={{ ...MONO, fontSize: 11, color: "rgba(255,255,255,0.5)" }}>
              of {total}
            </div>
          </div>
        </div>
      </section>

      {/* Zone explainers */}
      <div
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          ...MONO,
          fontSize: 11,
          color: "#6B7280",
          letterSpacing: "0.04em",
        }}
      >
        {promoted && meta.promotionZone > 0 && (
          <ZonePill
            label={`TOP ${meta.promotionZone} → ${LEAGUE_META[promoted].label}`}
            fg="#65A30D"
            bg="rgba(190,242,100,0.14)"
          />
        )}
        {demoted && meta.demotionZone > 0 && (
          <ZonePill
            label={`BOTTOM ${meta.demotionZone} → ${LEAGUE_META[demoted].label}`}
            fg="#DC2626"
            bg="rgba(248,113,113,0.10)"
          />
        )}
      </div>

      {/* Rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {data.users.map((u, index) => (
          <LeaderboardRow
            key={`row-${u.id || u.username || "anon"}-${index}`}
            user={u}
            zone={rowZone(u.rank, total, data.league)}
          />
        ))}
      </div>
    </>
  );
}

function ZonePill({ label, fg, bg }: { label: string; fg: string; bg: string }) {
  return (
    <span
      style={{
        padding: "5px 11px",
        borderRadius: 999,
        background: bg,
        color: fg,
      }}
    >
      {label}
    </span>
  );
}

function Skeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div
        style={{
          height: 140,
          borderRadius: 24,
          background: "rgba(11,11,15,0.04)",
          animation: "pulse 1.6s ease-in-out infinite",
        }}
      />
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 64,
            borderRadius: 14,
            background: "rgba(11,11,15,0.04)",
            animation: "pulse 1.6s ease-in-out infinite",
          }}
        />
      ))}
    </div>
  );
}
