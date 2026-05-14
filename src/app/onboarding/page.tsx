"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { getMyOnboarding } from "@/features/onboarding/api/onboardingApi";
import OnboardingFunnel from "@/features/onboarding/components/OnboardingFunnel";

export default function OnboardingPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    getMyOnboarding()
      .then((profile) => {
        if (profile.isCompleted) {
          router.replace("/for-you");
        } else {
          setReady(true);
        }
      })
      .catch((err) => {
        // 404 means no onboarding profile yet — show the funnel
        if (isAxiosError(err) && err.response?.status === 404) {
          setReady(true);
        } else {
          router.replace("/login");
        }
      });
  }, [router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  return <OnboardingFunnel />;
}
