import type { DailyChallenge } from "@/content/daily-challenges/types"

type ChallengeLoader = () => Promise<{ challenge: DailyChallenge }>

const LOADERS: Record<string, ChallengeLoader> = {
  "python-fizzbuzz": () => import("./python-fizzbuzz.challenge"),
  "python-reverse-string": () => import("./python-reverse-string.challenge"),
  "python-sum-evens": () => import("./python-sum-evens.challenge"),
}

// Listed in the order we want to surface them on the dashboard. The first
// id is "today's" challenge until a more involved scheduling system exists.
const ORDER: string[] = ["python-fizzbuzz", "python-reverse-string", "python-sum-evens"]

export async function loadChallenge(id: string): Promise<DailyChallenge | null> {
  const loader = LOADERS[id]
  if (!loader) return null
  const mod = await loader()
  return mod.challenge
}

export function challengeExists(id: string): boolean {
  return id in LOADERS
}

export function listChallengeIds(): string[] {
  return [...ORDER]
}

// Picks a stable challenge for the current calendar day so reloads don't
// cause the card to swap out underneath the user.
export function pickTodaysChallengeId(now: Date = new Date()): string {
  if (ORDER.length === 0) return ""
  const epochDay = Math.floor(now.getTime() / (1000 * 60 * 60 * 24))
  return ORDER[epochDay % ORDER.length]
}
