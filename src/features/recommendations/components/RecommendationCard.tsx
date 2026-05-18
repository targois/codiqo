"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles, Target, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Recommendation, RecommendationType } from "@/features/recommendations/types";
import { SKILL_META } from "@/features/adaptive-learning/utils/skillMeta";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface TypeStyle {
  label: string;
  icon: LucideIcon;
  fg: string;
  bg: string;
}

const TYPE_STYLES: Record<RecommendationType, TypeStyle> = {
  REVIEW:   { label: "REVIEW",     icon: BookOpen, fg: "#FBBF24", bg: "rgba(251,191,36,0.14)" },
  PRACTICE: { label: "PRACTICE",   icon: Target,   fg: "#22D3EE", bg: "rgba(34,211,238,0.12)" },
  ADVANCE:  { label: "READY NEXT", icon: Sparkles, fg: "#BEF264", bg: "rgba(190,242,100,0.14)" },
  NEW:      { label: "EXPLORE",    icon: Zap,      fg: "#A855F7", bg: "rgba(168,85,247,0.14)" },
};

interface Props {
  recommendation: Recommendation;
}

export default function RecommendationCard({ recommendation }: Props) {
  const style = TYPE_STYLES[recommendation.type];
  const Icon = style.icon;
  const skillMeta = SKILL_META[recommendation.skill];

  return (
    <Link
      href={`/lessons/${recommendation.lessonId}`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "16px 18px",
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 14,
        textDecoration: "none",
        color: "#0B0B0F",
        transition: "border-color 0.15s ease, transform 0.15s ease",
      }}
    >
      <span
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: style.bg,
          color: style.fg,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        <Icon size={20} strokeWidth={1.8} />
      </span>

      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              ...MONO,
              fontSize: 10.5,
              letterSpacing: "0.08em",
              padding: "2px 8px",
              borderRadius: 999,
              background: style.bg,
              color: style.fg,
            }}
          >
            {style.label}
          </span>
          <span style={{ ...MONO, fontSize: 10.5, color: "#9CA3AF" }}>
            {skillMeta?.label ?? recommendation.skill}
          </span>
        </div>
        <div
          style={{
            fontSize: 14,
            color: "#27272A",
            lineHeight: 1.5,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {recommendation.reason}
        </div>
      </div>

      <ArrowRight size={16} strokeWidth={1.8} color="#9CA3AF" />
    </Link>
  );
}
