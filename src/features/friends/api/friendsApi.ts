import apiClient from "@/shared/api/client";
import { unwrapList } from "@/shared/api/unwrapList";
import type {
  FriendActionPayload,
  FriendProgress,
  FriendRequestPayload,
  FriendSummary,
  League,
  PendingFriendRequest,
} from "@/features/friends/types";

const VALID_LEAGUES: League[] = ["BRONZE", "SILVER", "GOLD", "PLATINUM", "DIAMOND"];

// Backend payloads omit fields inconsistently — normalize once at the edge so
// every downstream component can trust the shape.
function normalizeFriend(f: Partial<FriendSummary>): FriendSummary {
  const league = (f.league && VALID_LEAGUES.includes(f.league)) ? f.league : "BRONZE";
  return {
    id: f.id ?? "",
    username: f.username ?? "",
    displayName: f.displayName ?? null,
    avatarUrl: f.avatarUrl ?? null,
    xp: f.xp ?? 0,
    level: f.level ?? 1,
    streak: f.streak ?? 0,
    league,
  };
}

function normalizeFriendProgress(f: Partial<FriendProgress>): FriendProgress {
  return {
    ...normalizeFriend(f),
    completedLessons: f.completedLessons ?? 0,
  };
}

function normalizePendingRequest(
  r: Partial<PendingFriendRequest>,
): PendingFriendRequest {
  return {
    id: r.id ?? "",
    username: r.username ?? "",
    displayName: r.displayName ?? null,
    avatarUrl: r.avatarUrl ?? null,
    direction: r.direction === "sent" ? "sent" : "received",
    createdAt: r.createdAt ?? "",
  };
}

export async function getFriends(): Promise<FriendSummary[]> {
  const { data } = await apiClient.get<unknown>("/friends");
  return unwrapList<Partial<FriendSummary>>(data, "friends", "items").map(normalizeFriend);
}

export async function getPendingFriendRequests(): Promise<PendingFriendRequest[]> {
  const { data } = await apiClient.get<unknown>("/friends/pending");
  return unwrapList<Partial<PendingFriendRequest>>(
    data,
    "requests",
    "pending",
    "items",
  ).map(normalizePendingRequest);
}

export async function getFriendsProgress(): Promise<FriendProgress[]> {
  const { data } = await apiClient.get<unknown>("/friends/progress");
  return unwrapList<Partial<FriendProgress>>(
    data,
    "friends",
    "progress",
    "items",
  ).map(normalizeFriendProgress);
}

export async function sendFriendRequest(payload: FriendRequestPayload): Promise<void> {
  await apiClient.post("/friends/request", payload);
}

export async function acceptFriendRequest(payload: FriendActionPayload): Promise<void> {
  await apiClient.post("/friends/accept", payload);
}

export async function rejectFriendRequest(payload: FriendActionPayload): Promise<void> {
  await apiClient.post("/friends/reject", payload);
}
