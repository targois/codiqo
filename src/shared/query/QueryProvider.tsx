"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

// One QueryClient per browser session. `useState` initializer guarantees we
// don't share clients across React fast-refresh cycles or accidentally
// re-create on every render.
export default function QueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Progression data (mastery, recs, reviews) changes after user
            // actions. We refetch on window focus so a second tab stays
            // current after the user solves something in another tab.
            staleTime: 30_000,
            refetchOnWindowFocus: true,
            retry: 1,
          },
        },
      }),
  );

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
