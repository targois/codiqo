import type { League } from "@/features/friends/types";

// XP thresholds and visual identity per league. Kept in one place so the
// emblem, row styling, and promotion/demotion math all stay in sync.
export interface LeagueMeta {
  label: string;
  short: string;
  minXp: number;
  maxXp: number | null;
  fg: string;
  bg: string;
  // Promotion zone size — top N players advance at the end of the week.
  promotionZone: number;
  // Demotion zone size — bottom N players drop a tier.
  demotionZone: number;
}

export const LEAGUE_META: Record<League, LeagueMeta> = {
  BRONZE:   { label: "Bronze",   short: "BR", minXp: 0,    maxXp: 199,  fg: "#B45309", bg: "rgba(180,83,9,0.12)",   promotionZone: 5, demotionZone: 0 },
  SILVER:   { label: "Silver",   short: "SI", minXp: 200,  maxXp: 499,  fg: "#64748B", bg: "rgba(100,116,139,0.14)", promotionZone: 5, demotionZone: 5 },
  GOLD:     { label: "Gold",     short: "GO", minXp: 500,  maxXp: 1499, fg: "#CA8A04", bg: "rgba(202,138,4,0.14)",  promotionZone: 4, demotionZone: 4 },
  PLATINUM: { label: "Platinum", short: "PL", minXp: 1500, maxXp: 3999, fg: "#0EA5E9", bg: "rgba(14,165,233,0.14)", promotionZone: 3, demotionZone: 4 },
  DIAMOND:  { label: "Diamond",  short: "DI", minXp: 4000, maxXp: null, fg: "#7C3AED", bg: "rgba(124,58,237,0.14)", promotionZone: 0, demotionZone: 4 },
};

export const LEAGUE_ORDER: League[] = ["BRONZE", "SILVER", "GOLD", "PLATINUM", "DIAMOND"];

export function nextLeague(current: League): League | null {
  const idx = LEAGUE_ORDER.indexOf(current);
  return idx >= 0 && idx < LEAGUE_ORDER.length - 1 ? LEAGUE_ORDER[idx + 1] : null;
}

export function previousLeague(current: League): League | null {
  const idx = LEAGUE_ORDER.indexOf(current);
  return idx > 0 ? LEAGUE_ORDER[idx - 1] : null;
}

export type RowZone = "promotion" | "neutral" | "demotion";

export function rowZone(rank: number, totalUsers: number, league: League): RowZone {
  const meta = LEAGUE_META[league];
  if (meta.promotionZone > 0 && rank <= meta.promotionZone) return "promotion";
  if (meta.demotionZone > 0 && rank > totalUsers - meta.demotionZone) return "demotion";
  return "neutral";
}
