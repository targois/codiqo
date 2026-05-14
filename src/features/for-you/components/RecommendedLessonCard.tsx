import Link from "next/link";
import type { DailyProgress, LessonDifficulty, RecommendedLesson } from "@/features/for-you/types";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  lesson: RecommendedLesson;
  dailyProgress: DailyProgress;
}

export default function RecommendedLessonCard({ lesson, dailyProgress }: Props) {
  const progressPct =
    dailyProgress.totalLessons > 0
      ? Math.round((dailyProgress.completedLessons / dailyProgress.totalLessons) * 100)
      : 0;

  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "1.1fr 0.9fr",
        background: "#0B0B0F",
        backgroundImage:
          "radial-gradient(900px 500px at 120% 110%, rgba(79,70,229,0.55), transparent 60%), radial-gradient(700px 400px at -10% -10%, rgba(190,242,100,0.10), transparent 60%)",
        color: "#fff",
        borderRadius: 24,
        padding: 32,
        gap: 24,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 11,
            ...MONO,
            letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.6)",
            alignSelf: "flex-start",
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: 999,
              background: "#BEF264",
              boxShadow: "0 0 0 4px rgba(190,242,100,0.18)",
            }}
          />
          CONTINUE WHERE YOU LEFT OFF
        </div>

        <h2 style={{ margin: 0, fontSize: 38, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
          {lesson.title}
        </h2>
        <p style={{ margin: 0, fontSize: 15, color: "rgba(255,255,255,0.65)", maxWidth: 440, lineHeight: 1.55 }}>
          {lesson.description}
        </p>

        {/* Progress */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
          <div
            style={{
              flex: 1,
              height: 6,
              background: "rgba(255,255,255,0.08)",
              borderRadius: 999,
              overflow: "hidden",
              maxWidth: 320,
            }}
          >
            <span
              style={{
                display: "block",
                height: "100%",
                background: "linear-gradient(90deg, #BEF264, #4F46E5)",
                borderRadius: 999,
                width: `${progressPct}%`,
              }}
            />
          </div>
          <span style={{ fontSize: 12, ...MONO, color: "rgba(255,255,255,0.6)" }}>
            {dailyProgress.completedLessons} of {dailyProgress.totalLessons} lessons
          </span>
        </div>

        {/* Meta pills */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <MetaPill>
            <ClockIcon /> {lesson.estimatedMinutes} min left
          </MetaPill>
          <MetaPill>
            <StarIcon /> +{lesson.xpReward} XP
          </MetaPill>
          <DifficultyPill difficulty={lesson.difficulty} />
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <Link
            href={`/lessons/${lesson.id}`}
            style={{
              height: 46,
              padding: "0 22px",
              border: "none",
              borderRadius: 12,
              background: "#fff",
              color: "#0B0B0F",
              fontFamily: "inherit",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
              boxShadow:
                "0 1px 0 rgba(255,255,255,0.08) inset, 0 8px 24px -8px rgba(11,11,15,0.45)",
            }}
          >
            Resume lesson <ArrowRightIcon />
          </Link>
          <button
            style={{
              height: 46,
              padding: "0 18px",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: 12,
              background: "transparent",
              color: "#fff",
              fontFamily: "inherit",
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            View track
          </button>
        </div>
      </div>

      {/* Right — code window + deco ring */}
      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: 380,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14,
            overflow: "hidden",
            boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "10px 14px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#FF5F57" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#FEBC2E" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#28C840" }} />
            <span style={{ ...MONO, fontSize: 11.5, color: "rgba(255,255,255,0.5)", marginLeft: 8 }}>
              generics.ts
            </span>
          </div>
          <pre
            style={{
              margin: 0,
              padding: "16px 18px",
              ...MONO,
              fontSize: 12.5,
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.85)",
              whiteSpace: "pre",
            }}
          >
            {"function "}<span style={{ color: "#BEF264" }}>identity</span>{"<"}<span style={{ color: "#A5B4FC" }}>T</span>{">(value: "}<span style={{ color: "#A5B4FC" }}>T</span>{"): "}<span style={{ color: "#A5B4FC" }}>T</span>{" {\n  return value;\n}\n\n"}<span style={{ color: "rgba(255,255,255,0.4)" }}>{"// ✦ Try it"}</span>{"\nidentity<"}<span style={{ color: "#A5B4FC" }}>string</span>{">("}  <span style={{ color: "#FBBF24" }}>{'"hi"'}</span>{");\nidentity<"}<span style={{ color: "#A5B4FC" }}>number</span>{">("}<span style={{ color: "#FBBF24" }}>42</span>{");"}
          </pre>
        </div>
        <div
          style={{
            position: "absolute",
            width: 260,
            height: 260,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 999,
            top: -40,
            right: -60,
            zIndex: 1,
          }}
        />
      </div>
    </section>
  );
}

function MetaPill({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "5px 10px",
        fontSize: 12,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 999,
        color: "rgba(255,255,255,0.85)",
      }}
    >
      {children}
    </span>
  );
}

function DifficultyPill({ difficulty }: { difficulty: LessonDifficulty }) {
  const isIntermediate = difficulty === "INTERMEDIATE";
  const label = difficulty === "BEGINNER" ? "Beginner" : difficulty === "BASIC" ? "Basic" : "Intermediate";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "5px 10px",
        fontSize: 12,
        background: isIntermediate ? "rgba(190,242,100,0.14)" : "rgba(255,255,255,0.06)",
        border: `1px solid ${isIntermediate ? "rgba(190,242,100,0.3)" : "rgba(255,255,255,0.08)"}`,
        borderRadius: 999,
        color: isIntermediate ? "#BEF264" : "rgba(255,255,255,0.85)",
      }}
    >
      {label}
    </span>
  );
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="#FBBF24">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
