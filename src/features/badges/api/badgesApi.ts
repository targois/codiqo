import apiClient from "@/shared/api/client";
import { unwrapList } from "@/shared/api/unwrapList";
import type { Badge, BadgeNotificationsResponse } from "@/features/badges/types";

export async function getMyBadges(): Promise<Badge[]> {
  const { data } = await apiClient.get<unknown>("/badges/me");
  return unwrapList<Badge>(data, "badges", "items");
}

export async function getBadgeNotifications(): Promise<BadgeNotificationsResponse> {
  const { data } = await apiClient.get<unknown>("/profile/badge-notifications");
  // Accept both `{ newBadges: [...] }` and a bare array.
  const newBadges = unwrapList<BadgeNotificationsResponse["newBadges"][number]>(
    data,
    "newBadges",
    "badges",
  );
  return { newBadges };
}

export async function markBadgeNotificationsSeen(): Promise<void> {
  await apiClient.post("/profile/badge-notifications/seen");
}
