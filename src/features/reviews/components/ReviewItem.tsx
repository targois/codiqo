"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DueReview } from "@/features/reviews/types";
import { SKILL_META } from "@/features/adaptive-learning/utils/skillMeta";
import {
  URGENCY_LABEL,
  URGENCY_TONE,
  reviewUrgency,
} from "@/features/reviews/utils/reviewMeta";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  review: DueReview;
}

export default function ReviewItem({ review }: Props) {
  const meta = SKILL_META[review.skillTag];
  const urgency = reviewUrgency(review.nextReviewAt);
  const tone = URGENCY_TONE[urgency];

  return (
    <Link
      href={`/lessons/${review.recommendedLessonId}`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 16px",
        background: "rgba(11,11,15,0.02)",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 14,
        textDecoration: "none",
        color: "#0B0B0F",
      }}
    >
      <span
        aria-hidden
        style={{
          width: 8,
          alignSelf: "stretch",
          borderRadius: 999,
          background: meta?.hue ?? "#9CA3AF",
          opacity: 0.65,
          flexShrink: 0,
        }}
      />

      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}>
            {meta?.label ?? review.skillTag}
          </span>
          <span
            style={{
              ...MONO,
              fontSize: 10.5,
              padding: "2px 8px",
              borderRadius: 999,
              background: tone.bg,
              color: tone.fg,
              letterSpacing: "0.06em",
            }}
          >
            {URGENCY_LABEL[urgency]}
          </span>
        </div>
        <div style={{ ...MONO, fontSize: 11, color: "#9CA3AF" }}>
          interval {review.intervalDays}d · rep #{review.repetitionCount}
        </div>
      </div>

      <ArrowRight size={16} strokeWidth={1.8} color="#9CA3AF" />
    </Link>
  );
}
