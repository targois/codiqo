"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ForYouSidebar from "@/features/for-you/components/ForYouSidebar";
import LeaderboardPageContent from "@/features/leaderboard/components/LeaderboardPageContent";
import { getMyProfile } from "@/features/profile/api/profileApi";
import type { ProfileData } from "@/features/profile/types";
import type { ForYouUser } from "@/features/for-you/types";
import { showErrorToast } from "@/shared/ui/toast";

type Status = "loading" | "ready" | "error";

export default function LeaderboardPage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("loading");
  const [profile, setProfile] = useState<ProfileData | null>(null);

  // The sidebar wants the same user shape as For You / Profile. We don't
  // need any leaderboard-specific bootstrapping — just enough profile data
  // to render the sidebar header alongside the leaderboard body.
  useEffect(() => {
    getMyProfile()
      .then((data) => {
        setProfile(data);
        setStatus("ready");
      })
      .catch((err) => {
        showErrorToast(err, "Failed to load your account. Please try again.");
        setStatus("error");
      });
  }, []);

  if (status === "loading") {
    return (
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          background: "#FAFAF7",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            border: "3px solid rgba(79,70,229,0.15)",
            borderTopColor: "#4F46E5",
            animation: "spin 0.7s linear infinite",
          }}
        />
      </div>
    );
  }

  if (status === "error" || !profile) {
    return (
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          background: "#FAFAF7",
        }}
      >
        <p style={{ fontSize: 14, color: "#52525B" }}>
          Couldn&apos;t load the leaderboard right now.
        </p>
        <button
          onClick={() => router.push("/for-you")}
          style={{
            height: 40,
            padding: "0 20px",
            borderRadius: 10,
            border: "none",
            background: "#0B0B0F",
            color: "#fff",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Back to dashboard
        </button>
      </div>
    );
  }

  const sidebarUser: ForYouUser = {
    username: profile.username,
    displayName: profile.displayName,
    xp: profile.xp,
    level: profile.level,
    streak: profile.streak,
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "260px 1fr",
        minHeight: "100vh",
        background: "#FAFAF7",
        color: "#0B0B0F",
      }}
    >
      <ForYouSidebar user={sidebarUser} tracks={[]} activePage="leaderboard" />
      <main style={{ overflowY: "auto" }}>
        <LeaderboardPageContent />
      </main>
    </div>
  );
}
