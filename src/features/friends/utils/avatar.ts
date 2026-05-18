// Generates initials + a stable accent color from a username. Used as a
// fallback avatar across friends/leaderboard surfaces when avatarUrl is null.

const ACCENT_HUES = [
  "#4F46E5",
  "#22D3EE",
  "#A855F7",
  "#F472B6",
  "#FBBF24",
  "#BEF264",
  "#34D399",
  "#FB923C",
  "#60A5FA",
];

export function avatarInitials(
  displayName: string | null | undefined,
  username: string | null | undefined,
): string {
  // Defensive: backends sometimes omit either field. Fall through to "?" so
  // the avatar never crashes the row that contains it.
  const source = (displayName ?? username ?? "").trim();
  if (!source) return "?";
  const parts = source.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

// Hash to a hue so the same user always gets the same color — keeps the
// friends list visually stable across re-renders.
export function avatarHue(username: string | null | undefined): string {
  const seed = username ?? "";
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return ACCENT_HUES[Math.abs(hash) % ACCENT_HUES.length];
}
