// Central place for all React Query keys so invalidation stays in sync
// across features. Keys are arrays so they compose cleanly with
// queryClient.invalidateQueries({ queryKey: ... }).

export const queryKeys = {
  badges: {
    me: ["badges", "me"] as const,
    notifications: ["badges", "notifications"] as const,
  },
  skills: {
    mastery: ["skills", "mastery"] as const,
  },
  recommendations: {
    all: ["recommendations"] as const,
  },
  reviews: {
    due: ["reviews", "due"] as const,
  },
  friends: {
    all: ["friends"] as const,
    pending: ["friends", "pending"] as const,
    progress: ["friends", "progress"] as const,
  },
  leaderboard: {
    current: ["leaderboard"] as const,
  },
  collaborativeChallenges: {
    all: ["collaborative-challenges"] as const,
  },
} as const;
