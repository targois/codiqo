"use client";

import type { SkillMastery } from "@/features/adaptive-learning/types";
import {
  MASTERY_LABEL,
  MASTERY_TONE,
  SKILL_META,
  masteryLevel,
} from "@/features/adaptive-learning/utils/skillMeta";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  mastery: SkillMastery;
}

export default function SkillCard({ mastery }: Props) {
  const meta = SKILL_META[mastery.skillTag];
  const level = masteryLevel(mastery.masteryScore, mastery.confidenceLevel);
  const tone = MASTERY_TONE[level];

  // Fill intensity = mastery * confidence — keeps the dial honest about
  // how sure the BKT model is. Floored so even early-attempt skills show
  // a faint trace instead of being invisible.
  const fill = Math.max(0.08, mastery.masteryScore * mastery.confidenceLevel);
  const percent = Math.round(mastery.masteryScore * 100);

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 16,
        padding: "16px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow background — modulated by mastery*confidence so strong+confident
          skills feel alive while weak/uncertain skills stay quiet. */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(260px 160px at 110% -10%, ${meta.hue}, transparent 65%)`,
          opacity: fill * 0.45,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" }}>
          {meta.label}
        </div>
        <span
          style={{
            ...MONO,
            fontSize: 10.5,
            letterSpacing: "0.06em",
            padding: "3px 9px",
            borderRadius: 999,
            background: tone.bg,
            color: tone.fg,
          }}
        >
          {MASTERY_LABEL[level]}
        </span>
      </div>

      <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 6 }}>
        <div
          style={{
            height: 6,
            background: "rgba(11,11,15,0.06)",
            borderRadius: 999,
            overflow: "hidden",
          }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span
            style={{
              display: "block",
              height: "100%",
              width: `${percent}%`,
              background: meta.hue,
              borderRadius: 999,
              transition: "width 0.6s ease",
            }}
          />
        </div>
        <div
          style={{
            ...MONO,
            fontSize: 10.5,
            color: "#9CA3AF",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>{percent}% mastery</span>
          <span>
            {mastery.correctAnswers}/{mastery.totalAttempts} correct
          </span>
        </div>
      </div>
    </div>
  );
}
