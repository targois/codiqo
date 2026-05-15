"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMyProfile } from "@/features/profile/api/profileApi";
import ProfilePageContent from "@/features/profile/components/ProfilePageContent";
import type { ProfileData } from "@/features/profile/types";
import { showErrorToast } from "@/shared/ui/toast";

type Status = "loading" | "ready" | "error";

export default function ProfilePage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("loading");
  const [profile, setProfile] = useState<ProfileData | null>(null);

  useEffect(() => {
    getMyProfile()
      .then((data) => {
        setProfile(data);
        setStatus("ready");
      })
      .catch((err) => {
        showErrorToast(err, "Failed to load profile. Please try again.");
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

  if (status === "error") {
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
          Something went wrong loading your profile.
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

  return <ProfilePageContent profile={profile!} />;
}
