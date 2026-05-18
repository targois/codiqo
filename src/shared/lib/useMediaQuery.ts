"use client";

import { useEffect, useState } from "react";

// SSR-safe media query hook. Starts as `false` on the server and during the
// first client render so we never trigger a hydration mismatch. After mount
// it syncs to the real match and re-renders if it changes. The brief
// "desktop-on-first-paint" flash is acceptable for our use cases (sidebar
// drawer, layout switches) and avoids hydration errors entirely.
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    // Sync on mount (DOM may not have matched our initial `false`).
    setMatches(mql.matches);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);

  return matches;
}
