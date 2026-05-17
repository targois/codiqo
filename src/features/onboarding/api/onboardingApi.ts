import apiClient from "@/shared/api/client";
import { setUserLevel } from "@/features/progression/user-level";
import type { CompleteOnboardingPayload, OnboardingProfile } from "@/features/onboarding/types";

export async function getMyOnboarding(): Promise<OnboardingProfile> {
  const response = await apiClient.get<OnboardingProfile>("/onboarding/me");
  // Refresh the cached level whenever we re-read onboarding so the
  // progression layer stays in sync with the backend.
  if (response.data?.currentLevel) {
    setUserLevel(response.data.currentLevel);
  }
  return response.data;
}

export async function completeOnboarding(payload: CompleteOnboardingPayload): Promise<OnboardingProfile> {
  const response = await apiClient.post<OnboardingProfile>("/onboarding", payload);
  // Persist locally so the dashboard / track / lesson pages can compute
  // unlocks immediately, even before /for-you is fetched.
  setUserLevel(payload.currentLevel);
  return response.data;
}
