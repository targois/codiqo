import type { ForYouData } from "@/features/for-you/types";
import DailyChallengeCard from "./DailyChallengeCard";
import EmptyLessonsState from "./EmptyLessonsState";
import ForYouHeader from "./ForYouHeader";
import ForYouSidebar from "./ForYouSidebar";
import ForYouTopBar from "./ForYouTopBar";
import NextLessonsList from "./NextLessonsList";
import RecommendedLessonCard from "./RecommendedLessonCard";
import SmallCards from "./SmallCards";

interface Props {
  data: ForYouData;
}

export default function ForYouPageContent({ data }: Props) {
  const { user, onboarding, dailyProgress, recommendedLesson, nextLessons } = data;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "260px 1fr",
        minHeight: "100vh",
        background: "#FAFAF7",
        color: "#0B0B0F",
      }}
    >
      <ForYouSidebar user={user} />

      <main style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <ForYouTopBar />

        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "28px 32px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <ForYouHeader user={user} onboarding={onboarding} />

          {recommendedLesson ? (
            <RecommendedLessonCard lesson={recommendedLesson} dailyProgress={dailyProgress} />
          ) : (
            <EmptyLessonsState />
          )}

          <section style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18 }}>
            {nextLessons.length > 0 && <NextLessonsList lessons={nextLessons} />}

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <DailyChallengeCard />
              <SmallCards />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
