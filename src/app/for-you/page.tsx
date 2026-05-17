"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getForYouData } from "@/features/for-you/api/forYouApi";
import ForYouPageContent from "@/features/for-you/components/ForYouPageContent";
import type { ForYouData } from "@/features/for-you/types";
import { showErrorToast } from "@/shared/ui/toast";

type Status = "loading" | "ready" | "error";

export default function ForYouPage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("loading");
  const [data, setData] = useState<ForYouData | null>(null);

  const load = useCallback(() => {
    setStatus("loading");
    getForYouData()
      .then((result) => {
        if (result.onboarding === null) {
          router.replace("/onboarding");
          return;
        }
        setData(result);
        setStatus("ready");
      })
      .catch((err) => {
        showErrorToast(err, "Failed to load your feed. Please try again.");
        setStatus("error");
      });
  }, [router]);

  // Initial fetch on mount. We deliberately don't go through `load` because
  // its synchronous `setStatus("loading")` would trigger a cascading render —
  // the initial state already starts as "loading" so we just kick off the
  // fetch directly.
  useEffect(() => {
    let cancelled = false;
    getForYouData()
      .then((result) => {
        if (cancelled) return;
        if (result.onboarding === null) {
          router.replace("/onboarding");
          return;
        }
        setData(result);
        setStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        showErrorToast(err, "Failed to load your feed. Please try again.");
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (status === "loading") {
    return <LoadingSkeleton />;
  }

  if (status === "error") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-surface px-4">
        <p className="text-sm text-ink-secondary">Something went wrong loading your feed.</p>
        <button
          onClick={load}
          className="rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-canvas hover:bg-ink/90"
        >
          Try again
        </button>
      </div>
    );
  }

  return <ForYouPageContent data={data!} />;
}

function LoadingSkeleton() {
  return (
    <div className="flex min-h-screen bg-surface">
      {/* Sidebar skeleton */}
      <div className="hidden md:block w-56 shrink-0 border-r border-zinc-200 bg-canvas" />
      {/* Main skeleton */}
      <div className="flex-1 px-10 py-8">
        <div className="mx-auto max-w-3xl space-y-5">
          <div className="h-6 w-36 animate-pulse rounded bg-zinc-200" />
          <div className="h-10 w-72 animate-pulse rounded-lg bg-zinc-200" />
          <div className="flex gap-3">
            {[80, 64, 80].map((w, i) => (
              <div key={i} className={`h-14 w-${w} animate-pulse rounded-xl bg-zinc-200`} />
            ))}
          </div>
          <div className="h-52 animate-pulse rounded-2xl bg-zinc-200" />
          <div className="h-48 animate-pulse rounded-2xl bg-zinc-200" />
        </div>
      </div>
    </div>
  );
}
