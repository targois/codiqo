import apiClient from "@/shared/api/client";
import type {
  ForYouData,
  NextLesson,
  RecommendedLesson,
  TrackProgress,
} from "@/features/for-you/types";
import { buildTrackData } from "@/content/python/loader";
import { getProgressionState } from "@/features/progression/progression";
import { setUserLevel } from "@/features/progression/user-level";

// Backend still owns the user/onboarding/streak/level fields. Lesson lists
// (recommended, up-next, track progress) are derived locally from the
// progression layer + curriculum, then overlaid on top of the backend
// response so the dashboard always reflects the frontend-owned curriculum.

interface BackendForYouShape {
  user: ForYouData["user"];
  onboarding: ForYouData["onboarding"];
  dailyProgress?: ForYouData["dailyProgress"];
  stats?: ForYouData["stats"];
  // Legacy lesson fields are intentionally ignored — we rebuild from local
  // content below.
}

const NEXT_LESSONS_WINDOW = 6;

export async function getForYouData(): Promise<ForYouData> {
  const { data } = await apiClient.get<BackendForYouShape>("/for-you");

  // Mirror the backend's onboarding level into the local progression cache
  // so unlock/recommendation logic stays consistent across the app.
  if (data.onboarding?.currentLevel) {
    setUserLevel(data.onboarding.currentLevel);
  }

  const track = await buildTrackData();
  const flatLessons = track.modules.flatMap((m) => m.lessons);
  const progression = getProgressionState();

  // The recommendation is the user's "now" lesson (entry-aware). For a
  // brand-new user this is the first lesson of their entry module; once
  // they've started, it's the next uncompleted lesson.
  const recommendedId = progression.recommendedLessonId;
  const recommendedLessonMeta = recommendedId
    ? flatLessons.find((l) => l.id === recommendedId) ?? null
    : null;

  const recommendedLesson: RecommendedLesson | null = recommendedLessonMeta
    ? {
        id: recommendedLessonMeta.id,
        title: recommendedLessonMeta.title,
        description: recommendedLessonMeta.description,
        estimatedMinutes: recommendedLessonMeta.estimatedMinutes,
        xpReward: recommendedLessonMeta.xpReward,
        difficulty: recommendedLessonMeta.difficulty,
        progressPercent: track.progressPercent,
        completedLessons: track.completedLessons,
        totalLessons: track.totalLessons,
        language: "PYTHON",
      }
    : null;

  // Build a small "up next" window centred on the current lesson so the user
  // sees a couple of recently-touched lessons plus the next handful.
  const anchorIndex = recommendedId
    ? flatLessons.findIndex((l) => l.id === recommendedId)
    : flatLessons.length;
  const start = Math.max(0, anchorIndex - 1);
  const end = Math.min(flatLessons.length, start + NEXT_LESSONS_WINDOW);
  const nextLessons: NextLesson[] = flatLessons.slice(start, end).map((l) => ({
    id: l.id,
    title: l.title,
    isCompleted: l.isCompleted,
    isLocked: l.isLocked,
  }));

  const tracks: TrackProgress[] = [
    { language: "PYTHON", progressPercent: track.progressPercent },
  ];

  return {
    user: data.user,
    onboarding: data.onboarding,
    dailyProgress: data.dailyProgress ?? { completedLessons: 0, totalLessons: 1 },
    stats: data.stats ?? {
      completedLessons: track.completedLessons,
      totalMinutesLearned: 0,
    },
    recommendedLesson,
    nextLessons,
    tracks,
  };
}
