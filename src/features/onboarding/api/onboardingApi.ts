import apiClient from "@/shared/api/client";
import type { CompleteOnboardingPayload, OnboardingProfile } from "@/features/onboarding/types";

export async function getMyOnboarding(): Promise<OnboardingProfile> {
  const response = await apiClient.get<OnboardingProfile>("/onboarding/me");
  return response.data;
}

export async function completeOnboarding(payload: CompleteOnboardingPayload): Promise<OnboardingProfile> {
  const response = await apiClient.post<OnboardingProfile>("/onboarding", payload);
  return response.data;
}
