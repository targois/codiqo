import apiClient from "@/shared/api/client";
import type { ProfileData } from "@/features/profile/types";

export async function getMyProfile(): Promise<ProfileData> {
  const response = await apiClient.get<ProfileData>("/profile/me");
  return response.data;
}

export async function logout(): Promise<void> {
  await apiClient.post<{ success: true }>("/profile/logout");
}
