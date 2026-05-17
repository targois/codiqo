import Link from "next/link";
import type { NextLesson } from "@/features/for-you/types";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  lessons: NextLesson[];
}

export default function NextLessonsList({ lessons }: Props) {
  if (lessons.length === 0) return null;

  const firstActiveIndex = lessons.findIndex((l) => !l.isCompleted && !l.isLocked);

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 20,
        padding: 22,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div
            style={{
              ...MONO,
              fontSize: 11,
              color: "#6B7280",
              letterSpacing: "0.06em",
              marginBottom: 4,
            }}
          >
            YOUR PATH
          </div>
          <h3 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>
            Up next this week
          </h3>
        </div>
        <Link
          href="/track/python"
          style={{
            fontSize: 13,
            color: "#4F46E5",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          See full path →
        </Link>
      </div>

      <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
        {lessons.map((lesson, i) => {
          const isActive = i === firstActiveIndex;
          return (
            <LessonRow
              key={lesson.id}
              lesson={lesson}
              index={i}
              isActive={isActive}
            />
          );
        })}
      </ol>
    </div>
  );
}

function LessonRow({
  lesson,
  index,
  isActive,
}: {
  lesson: NextLesson;
  index: number;
  isActive: boolean;
}) {
  const num = String(index + 1).padStart(2, "0");

  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "12px 12px",
    borderRadius: 12,
    border: isActive
      ? "1px solid rgba(79,70,229,0.18)"
      : "1px solid transparent",
    background: isActive ? "rgba(79,70,229,0.06)" : "transparent",
    opacity: lesson.isLocked ? 0.6 : 1,
    textDecoration: "none",
    color: "inherit",
  };

  const inner = (
    <>
      <span
        style={{
          width: 30,
          height: 30,
          borderRadius: 999,
          display: "grid",
          placeItems: "center",
          ...MONO,
          fontSize: 12,
          fontWeight: 600,
          flexShrink: 0,
          background: lesson.isCompleted
            ? "#0B0B0F"
            : isActive
            ? "#4F46E5"
            : "rgba(11,11,15,0.05)",
          color: lesson.isLocked ? "#9CA3AF" : lesson.isCompleted || isActive ? "#fff" : "#52525B",
          border: lesson.isLocked ? "1px dashed rgba(11,11,15,0.18)" : "none",
        }}
      >
        {lesson.isCompleted ? <CheckIcon /> : lesson.isLocked ? <LockIcon /> : num}
      </span>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 14.5,
            fontWeight: 500,
            color: "#0B0B0F",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {lesson.title}
        </div>
      </div>

      {isActive && (
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 11.5,
            fontWeight: 600,
            color: "#4F46E5",
            background: "#fff",
            border: "1px solid rgba(79,70,229,0.25)",
            padding: "4px 8px",
            borderRadius: 999,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: "#4F46E5",
              boxShadow: "0 0 0 3px rgba(79,70,229,0.2)",
            }}
          />
          Now
        </span>
      )}

      {lesson.isCompleted && (
        <span
          style={{
            fontSize: 11,
            ...MONO,
            color: "#16A34A",
            background: "rgba(22,163,74,0.08)",
            padding: "3px 8px",
            borderRadius: 999,
          }}
        >
          ✓
        </span>
      )}
    </>
  );

  if (lesson.isLocked) {
    return <li style={rowStyle}>{inner}</li>;
  }

  return (
    <li style={{ listStyle: "none" }}>
      <Link href={`/lessons/${lesson.id}`} style={rowStyle}>
        {inner}
      </Link>
    </li>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
