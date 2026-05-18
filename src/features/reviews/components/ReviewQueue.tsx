"use client";

import { useReviewsDue } from "@/features/reviews/hooks/useReviewsDue";
import ReviewItem from "@/features/reviews/components/ReviewItem";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  hideWhenEmpty?: boolean;
}

export default function ReviewQueue({ hideWhenEmpty }: Props) {
  const { data, isLoading, isError } = useReviewsDue();

  const reviews = data?.reviews ?? [];

  if (hideWhenEmpty && reviews.length === 0 && !isLoading) return null;

  return (
    <section
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 20,
        padding: "20px 22px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <header style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <div>
          <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.08em" }}>
            REVIEWS
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 6, letterSpacing: "-0.01em" }}>
            {summaryHeadline(reviews.length)}
          </div>
        </div>
        {reviews.length > 0 && (
          <span
            style={{
              ...MONO,
              fontSize: 11,
              padding: "3px 10px",
              borderRadius: 999,
              background: "rgba(190,242,100,0.14)",
              color: "#84CC16",
              letterSpacing: "0.06em",
            }}
          >
            {reviews.length} ready
          </span>
        )}
      </header>

      {isLoading && <Skeleton />}
      {isError && (
        <p style={{ fontSize: 13, color: "#9CA3AF", margin: 0 }}>
          Couldn&apos;t load your review queue right now.
        </p>
      )}
      {!isLoading && reviews.length === 0 && (
        <p style={{ fontSize: 13, color: "#6B7280", margin: 0, lineHeight: 1.55 }}>
          You&apos;re all caught up. We&apos;ll surface skills when they&apos;re due for a refresh.
        </p>
      )}
      {reviews.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {reviews.map((r) => (
            <ReviewItem key={r.skillTag} review={r} />
          ))}
        </div>
      )}
    </section>
  );
}

function summaryHeadline(count: number): string {
  if (count === 0) return "No reviews due";
  if (count === 1) return "1 review ready for today";
  return `${count} reviews ready for today`;
}

function Skeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {Array.from({ length: 2 }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 60,
            borderRadius: 14,
            background: "rgba(11,11,15,0.04)",
            animation: "pulse 1.6s ease-in-out infinite",
          }}
        />
      ))}
    </div>
  );
}
