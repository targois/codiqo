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
  const { user, onboarding, recommendedLesson, nextLessons, tracks } = data;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "260px 1fr",
        height: "100vh",
        overflow: "hidden",
        background: "#FAFAF7",
        color: "#0B0B0F",
      }}
    >
      <ForYouSidebar user={user} tracks={tracks} />

      <main style={{ display: "flex", flexDirection: "column", minHeight: 0, overflow: "hidden" }}>
        <ForYouTopBar />

        {/* Scroll container: height-constrained, clips overflow */}
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
          {/* Content column: unconstrained, grows to natural height so scroll works */}
          <div
            style={{
              padding: "28px 32px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <ForYouHeader user={user} onboarding={onboarding} />

            {recommendedLesson ? (
              <RecommendedLessonCard lesson={recommendedLesson} />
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
        </div>
      </main>
    </div>
  );
}
