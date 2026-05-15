"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { logout } from "@/features/profile/api/profileApi";
import { removeToken } from "@/shared/lib/token";
import { showSuccessToast } from "@/shared/ui/toast";
import type { ForYouUser } from "@/features/for-you/types";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  user: ForYouUser;
}

export default function SidebarUserCard({ user }: Props) {
  const router = useRouter();
  const displayName = user.displayName ?? user.username;
  const avatarLetter = displayName.charAt(0).toUpperCase();

  async function handleLogout() {
    try {
      await logout();
    } catch {
      // ignore server errors — token removal happens regardless
    } finally {
      removeToken();
      showSuccessToast("Signed out successfully");
      router.push("/login");
    }
  }

  return (
    <div style={{ marginTop: "auto" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 10px",
          border: "1px solid rgba(11,11,15,0.06)",
          borderRadius: 12,
          background: "#FAFAF7",
        }}
      >
        {/* Avatar + name → link to profile */}
        <Link
          href="/profile"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            flex: 1,
            minWidth: 0,
            textDecoration: "none",
          }}
        >
          <span
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              background: "linear-gradient(135deg, #4F46E5, #BEF264)",
              display: "grid",
              placeItems: "center",
              color: "#fff",
              fontWeight: 600,
              fontSize: 13,
              flexShrink: 0,
            }}
          >
            {avatarLetter}
          </span>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "#0B0B0F",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {displayName}
            </div>
            <div style={{ ...MONO, fontSize: 11, color: "#6B7280" }}>
              Level {user.level} · {user.xp.toLocaleString()} XP
            </div>
          </div>
        </Link>

        {/* Logout */}
        <button
          onClick={handleLogout}
          title="Log out"
          style={{
            width: 26,
            height: 26,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            color: "#6B7280",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <LogOutIcon />
        </button>
      </div>
    </div>
  );
}

function LogOutIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}
