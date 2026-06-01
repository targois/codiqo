"use client";

import type { ForYouData } from "@/features/for-you/types";
import { useBreakpoint } from "@/shared/lib/useBreakpoint";
import DailyChallengeCard from "./DailyChallengeCard";
import EmptyLessonsState from "./EmptyLessonsState";
import ForYouHeader from "./ForYouHeader";
import ForYouSidebar from "./ForYouSidebar";
import ForYouTopBar from "./ForYouTopBar";
import MobileNav from "./MobileNav";
import NextLessonsList from "./NextLessonsList";
import RecommendedLessonCard from "./RecommendedLessonCard";
import SmallCards from "./SmallCards";
import RecommendationsList from "@/features/recommendations/components/RecommendationsList";
import ReviewQueue from "@/features/reviews/components/ReviewQueue";

interface Props {
  data: ForYouData;
}

export default function ForYouPageContent({ data }: Props) {
  const { user, onboarding, recommendedLesson, nextLessons, tracks } = data;
  const { isMobileOrTablet } = useBreakpoint();

  return (
    <div
      style={{
        display: "grid",
        // `minmax(0, 1fr)` (not bare `1fr`) so the main column can SHRINK
        // below its min-content width. Without this, any wide child (e.g. the
        // code window's `<pre white-space: pre>` in the hero) expands the
        // grid track past the viewport — visible horizontal overflow on phones.
        gridTemplateColumns: isMobileOrTablet
          ? "minmax(0, 1fr)"
          : "260px minmax(0, 1fr)",
        minHeight: "100vh",
        background: "#FAFAF7",
        color: "#0B0B0F",
      }}
    >
      <ForYouSidebar user={user} tracks={tracks} />
      <MobileNav user={user} tracks={tracks} activePage="home" />

      <main
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          // Belt-and-suspenders: even with minmax(0, …) above, an explicit
          // min-width:0 + max-width:100% makes every flex/grid descendant
          // honour the parent's viewport bounds.
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        {/* Desktop top bar (search). Hidden on mobile — MobileNav handles it. */}
        <div className="hidden md:block">
          <ForYouTopBar />
        </div>

        <div style={{ flex: 1, minHeight: 0 }}>
          <div
            style={{
              padding: isMobileOrTablet ? "16px 16px 24px" : "28px 32px 32px",
              display: "flex",
              flexDirection: "column",
              gap: isMobileOrTablet ? 16 : 24,
              maxWidth: isMobileOrTablet ? "100%" : undefined,
            }}
          >
            <ForYouHeader user={user} onboarding={onboarding} />

            {recommendedLesson ? (
              <RecommendedLessonCard lesson={recommendedLesson} />
            ) : (
              <EmptyLessonsState />
            )}

            <ReviewQueue hideWhenEmpty />
            <RecommendationsList hideWhenEmpty />

            {/* Side-by-side on desktop, stacked on mobile. The daily challenge
                + small cards column drops below the lessons list. */}
            <section
              style={{
                display: "grid",
                gridTemplateColumns: isMobileOrTablet
                  ? "minmax(0, 1fr)"
                  : "minmax(0, 1.4fr) minmax(0, 1fr)",
                gap: isMobileOrTablet ? 14 : 18,
              }}
            >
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
