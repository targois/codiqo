import apiClient from "@/shared/api/client";
import { unwrapList } from "@/shared/api/unwrapList";
import type {
  CollaborativeChallenge,
  CreateCollaborativeChallengePayload,
  JoinCollaborativeChallengePayload,
} from "@/features/collaborative-challenges/types";

export async function getCollaborativeChallenges(): Promise<CollaborativeChallenge[]> {
  const { data } = await apiClient.get<unknown>("/challenges");
  // Backend may return `[...]` or `{ challenges: [...] }`; both are accepted.
  return unwrapList<CollaborativeChallenge>(data, "challenges", "items").map(
    normalizeChallenge,
  );
}

export async function createCollaborativeChallenge(
  payload: CreateCollaborativeChallengePayload,
): Promise<CollaborativeChallenge> {
  const { data } = await apiClient.post<CollaborativeChallenge>("/challenges/create", payload);
  return normalizeChallenge(data);
}

export async function joinCollaborativeChallenge(
  payload: JoinCollaborativeChallengePayload,
): Promise<CollaborativeChallenge> {
  const { data } = await apiClient.post<CollaborativeChallenge>("/challenges/join", payload);
  return normalizeChallenge(data);
}

// Backend payloads occasionally omit numeric fields or the participants
// array, and the response may use either the new (`xpGoal`/`expiresAt`) or
// the legacy (`targetXp`/`deadline`) field names. Normalize once at the
// edge so every downstream component can trust a single shape.
type RawChallenge = Partial<CollaborativeChallenge> & {
  targetXp?: number;
  deadline?: string;
};

function normalizeChallenge(c: RawChallenge): CollaborativeChallenge {
  const participants = Array.isArray(c?.participants)
    ? c.participants.map((p) => ({
        userId: p?.userId ?? "",
        username: p?.username ?? "",
        displayName: p?.displayName ?? null,
        avatarUrl: p?.avatarUrl ?? null,
        xpContributed: p?.xpContributed ?? 0,
      }))
    : [];

  return {
    id: c.id ?? "",
    title: c.title ?? "Untitled challenge",
    description: c.description ?? null,
    xpGoal: c.xpGoal ?? c.targetXp ?? 0,
    currentXp: c.currentXp ?? 0,
    status: c.status ?? "ACTIVE",
    createdAt: c.createdAt ?? "",
    expiresAt: c.expiresAt ?? c.deadline ?? new Date().toISOString(),
    participants,
  };
}
