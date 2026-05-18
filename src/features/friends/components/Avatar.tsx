"use client";

import { avatarHue, avatarInitials } from "@/features/friends/utils/avatar";

interface Props {
  username: string | null | undefined;
  displayName: string | null | undefined;
  avatarUrl?: string | null;
  size?: number;
}

export default function Avatar({ username, displayName, avatarUrl, size = 36 }: Props) {
  const initials = avatarInitials(displayName, username);
  const hue = avatarHue(username);
  const altText = displayName ?? username ?? "user";

  if (avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatarUrl}
        alt={altText}
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          borderRadius: 999,
          objectFit: "cover",
          flexShrink: 0,
        }}
      />
    );
  }

  return (
    <span
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        background: `linear-gradient(135deg, ${hue}, #0B0B0F)`,
        color: "#fff",
        display: "grid",
        placeItems: "center",
        fontSize: Math.round(size * 0.4),
        fontWeight: 600,
        letterSpacing: "0.02em",
        flexShrink: 0,
      }}
    >
      {initials}
    </span>
  );
}
