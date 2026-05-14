"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import { completeOnboarding } from "@/features/onboarding/api/onboardingApi";
import {
  dailyTimeStep,
  formatStep,
  goalStep,
  languageStep,
  levelStep,
} from "@/features/onboarding/constants/onboardingOptions";
import type {
  CompleteOnboardingPayload,
  DailyLearningTime,
  LearningGoal,
  PreferredLearningFormat,
  ProgrammingLanguage,
  UserLearningLevel,
} from "@/features/onboarding/types";
import { showErrorToast, showSuccessToast } from "@/shared/ui/toast";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

type Selections = {
  selectedLanguage: ProgrammingLanguage | null;
  currentLevel: UserLearningLevel | null;
  learningGoal: LearningGoal | null;
  dailyTime: DailyLearningTime | null;
  preferredFormat: PreferredLearningFormat | null;
};

const STEPS = [languageStep, levelStep, goalStep, dailyTimeStep, formatStep];
const STEP_LABELS = ["Stack", "Goal", "Level", "Schedule", "Profile"];
const TOTAL = STEPS.length;

// Language chips for step 1 — 8 cards matching reference
const LANG_CHIPS: Record<string, { bg: string; fg: string; abbr: string; sub: string; level: string; soon?: boolean }> = {
  JAVASCRIPT: { bg: "#F7DF1E", fg: "#0B0B0F", abbr: "JS", sub: "The language of the web", level: "Beginner-friendly" },
  TYPESCRIPT: { bg: "#3178C6", fg: "#fff",     abbr: "TS", sub: "JavaScript, but typed", level: "Intermediate" },
  PYTHON:     { bg: "#3776AB", fg: "#fff",     abbr: "PY", sub: "AI, data, automation", level: "Beginner-friendly" },
  HTML_CSS:   { bg: "#E34F26", fg: "#fff",     abbr: "</>", sub: "Build interfaces from scratch", level: "Beginner-friendly" },
  GO:         { bg: "#00ADD8", fg: "#fff",     abbr: "Go", sub: "Backend & infrastructure", level: "Intermediate" },
  SQL:        { bg: "#0B0B0F", fg: "#fff",     abbr: "DB", sub: "Talk to databases", level: "Beginner-friendly" },
  RUST:       { bg: "#CE412B", fg: "#fff",     abbr: "RS", sub: "Fast, safe, low-level", level: "Advanced", soon: true },
  SWIFT:      { bg: "#F05138", fg: "#fff",     abbr: "Sw", sub: "Native iOS apps", level: "Intermediate", soon: true },
};

// Display order for language step
const LANG_ORDER = ["JAVASCRIPT", "TYPESCRIPT", "PYTHON", "HTML_CSS", "RUST", "GO", "SQL", "SWIFT"];

export default function OnboardingFunnel() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<Selections>({
    selectedLanguage: null,
    currentLevel: null,
    learningGoal: null,
    dailyTime: null,
    preferredFormat: null,
  });
  const [submitting, setSubmitting] = useState(false);

  const selectionKeys: (keyof Selections)[] = [
    "selectedLanguage",
    "currentLevel",
    "learningGoal",
    "dailyTime",
    "preferredFormat",
  ];

  const currentKey = selectionKeys[step];
  const currentStep = STEPS[step];
  const currentValue = selections[currentKey];
  const isLast = step === TOTAL - 1;
  const percent = Math.round(((step + 1) / TOTAL) * 100);
  const isLanguageStep = step === 0;

  function selectOption(value: string) {
    // For language step, only allow selecting known backend values
    if (isLanguageStep) {
      const knownValues: ProgrammingLanguage[] = ["JAVASCRIPT", "TYPESCRIPT", "PYTHON", "HTML_CSS"];
      if (!knownValues.includes(value as ProgrammingLanguage)) return;
    }
    setSelections((prev) => ({ ...prev, [currentKey]: value }));
  }

  async function handleContinue() {
    if (!currentValue) return;
    if (!isLast) {
      setStep((s) => s + 1);
      return;
    }
    const payload = selections as CompleteOnboardingPayload;
    setSubmitting(true);
    try {
      await completeOnboarding(payload);
      showSuccessToast("You're all set. Let's start learning.");
      router.push("/for-you");
    } catch (err) {
      showErrorToast(err, "Failed to save your preferences. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const selectedLangLabel = selections.selectedLanguage
    ? LANG_CHIPS[selections.selectedLanguage]?.abbr ?? selections.selectedLanguage
    : null;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FAFAF7",
        fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif",
        color: "#0B0B0F",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          padding: "20px 40px",
          borderBottom: "1px solid rgba(11,11,15,0.06)",
          background: "#fff",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 140 }}>
          <span style={{ ...MONO, fontSize: 20, fontWeight: 600 }}>
            <span style={{ color: "#4F46E5" }}>{"{"}</span>
            <span style={{ color: "#BEF264" }}>c</span>
            <span style={{ color: "#4F46E5" }}>{"}"}</span>
          </span>
          <span style={{ ...MONO, fontSize: 15 }}>Codiqo</span>
        </div>

        {/* Stepper */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          {STEP_LABELS.map((label, i) => {
            const active = i === step;
            const done = i < step;
            return (
              <Fragment key={label}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      ...MONO,
                      width: 26,
                      height: 26,
                      borderRadius: 999,
                      border: "1px solid",
                      display: "grid",
                      placeItems: "center",
                      fontSize: 12,
                      fontWeight: 600,
                      background: active ? "#0B0B0F" : done ? "#0B0B0F" : "transparent",
                      color: active || done ? "#fff" : "#9CA3AF",
                      borderColor: active ? "#0B0B0F" : done ? "#0B0B0F" : "rgba(11,11,15,0.15)",
                      flexShrink: 0,
                    }}
                  >
                    {done ? (
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : i + 1}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: active ? "#0B0B0F" : "#9CA3AF" }}>
                    {label}
                  </span>
                </div>
                {i < STEP_LABELS.length - 1 && (
                  <span style={{ width: 32, height: 1, background: "rgba(11,11,15,0.12)" }} />
                )}
              </Fragment>
            );
          })}
        </div>

        <button
          type="button"
          style={{
            border: "1px solid rgba(11,11,15,0.1)",
            background: "#fff",
            height: 36,
            padding: "0 14px",
            borderRadius: 10,
            fontSize: 13,
            fontFamily: "inherit",
            color: "#52525B",
            cursor: "pointer",
            minWidth: 140,
          }}
          onClick={() => router.push("/for-you")}
        >
          Skip for now
        </button>
      </header>

      {/* Body */}
      <div
        style={{
          flex: 1,
          padding: "44px 80px 32px",
          maxWidth: 1100,
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: 36,
        }}
      >
        {/* Kicker row */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ ...MONO, fontSize: 11.5, color: "#6B7280", letterSpacing: "0.06em" }}>
              STEP {String(step + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
            </span>
            <div
              style={{
                flex: "0 0 180px",
                height: 4,
                background: "rgba(11,11,15,0.08)",
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${percent}%`,
                  background: "linear-gradient(90deg, #4F46E5, #6366F1)",
                  borderRadius: 999,
                  transition: "width 0.3s ease",
                }}
              />
            </div>
            <span style={{ ...MONO, fontSize: 11.5, color: "#0B0B0F", fontWeight: 600 }}>{percent}%</span>
          </div>

          <h1
            style={{
              margin: "8px 0 0",
              fontSize: 52,
              lineHeight: 1.02,
              fontWeight: 600,
              letterSpacing: "-0.035em",
            }}
          >
            {isLanguageStep ? (
              <>
                What do you want to{" "}
                <em
                  style={{
                    fontStyle: "normal",
                    background: "linear-gradient(120deg, #4F46E5, #BEF264)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  learn
                </em>
                ?
              </>
            ) : (
              currentStep.title
            )}
          </h1>

          {isLanguageStep && (
            <p style={{ margin: 0, fontSize: 16, color: "#52525B", maxWidth: 560, lineHeight: 1.5 }}>
              Pick one or more. We&apos;ll build a personalized path — you can always add more later.
            </p>
          )}
        </div>

        {/* Cards grid */}
        {isLanguageStep ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {LANG_ORDER.map((key) => {
              const chip = LANG_CHIPS[key];
              if (!chip) return null;
              const selected = currentValue === key;
              const isSoon = chip.soon;
              const knownValues: ProgrammingLanguage[] = ["JAVASCRIPT", "TYPESCRIPT", "PYTHON", "HTML_CSS"];
              const isSelectable = knownValues.includes(key as ProgrammingLanguage);

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => isSelectable && !isSoon && selectOption(key)}
                  disabled={isSoon || !isSelectable}
                  style={{
                    position: "relative",
                    background: "#fff",
                    border: selected ? "1px solid #0B0B0F" : "1px solid rgba(11,11,15,0.08)",
                    borderRadius: 16,
                    padding: "16px 16px 18px",
                    textAlign: "left",
                    fontFamily: "inherit",
                    color: "#0B0B0F",
                    cursor: isSoon || !isSelectable ? "default" : "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    minHeight: 150,
                    opacity: isSoon ? 0.65 : 1,
                    boxShadow: selected
                      ? "0 0 0 4px rgba(11,11,15,0.04), 0 8px 20px -12px rgba(11,11,15,0.25)"
                      : "none",
                    transition: "all 0.12s ease",
                  }}
                >
                  {/* Check circle */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        display: "grid",
                        placeItems: "center",
                        ...MONO,
                        fontWeight: 700,
                        fontSize: 13,
                        background: chip.bg,
                        color: chip.fg,
                        flexShrink: 0,
                      }}
                    >
                      {chip.abbr}
                    </span>
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 999,
                        background: "#0B0B0F",
                        display: "grid",
                        placeItems: "center",
                        opacity: selected ? 1 : 0,
                        transition: "opacity 0.12s",
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  </div>

                  <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" }}>{chip.abbr === "JS" ? "JavaScript" : chip.abbr === "TS" ? "TypeScript" : chip.abbr === "PY" ? "Python" : chip.abbr === "</>" ? "HTML & CSS" : chip.abbr === "Go" ? "Go" : chip.abbr === "DB" ? "SQL" : chip.abbr === "RS" ? "Rust" : "Swift"}</div>
                  <div style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.4 }}>{chip.sub}</div>

                  <div
                    style={{
                      marginTop: "auto",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      paddingTop: 8,
                      borderTop: "1px dashed rgba(11,11,15,0.08)",
                    }}
                  >
                    <span style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.02em" }}>
                      {chip.level}
                    </span>
                    {isSoon && (
                      <span
                        style={{
                          ...MONO,
                          fontSize: 10,
                          background: "rgba(11,11,15,0.06)",
                          color: "#52525B",
                          padding: "2px 6px",
                          borderRadius: 6,
                          marginLeft: "auto",
                        }}
                      >
                        Soon
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 14,
              maxWidth: 720,
            }}
          >
            {currentStep.options.map((opt) => {
              const selected = currentValue === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => selectOption(opt.value)}
                  style={{
                    position: "relative",
                    background: "#fff",
                    border: selected ? "1px solid #0B0B0F" : "1px solid rgba(11,11,15,0.08)",
                    borderRadius: 16,
                    padding: "16px 16px 18px",
                    textAlign: "left",
                    fontFamily: "inherit",
                    color: "#0B0B0F",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    minHeight: 80,
                    boxShadow: selected
                      ? "0 0 0 4px rgba(11,11,15,0.04), 0 8px 20px -12px rgba(11,11,15,0.25)"
                      : "none",
                    transition: "all 0.12s ease",
                  }}
                >
                  {selected && (
                    <span
                      style={{
                        position: "absolute",
                        right: 14,
                        top: 14,
                        width: 22,
                        height: 22,
                        borderRadius: 999,
                        background: "#0B0B0F",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 500 }}>{opt.label}</p>
                </button>
              );
            })}
          </div>
        )}

        <div style={{ flex: 1 }} />

        {/* Footer card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 20px",
            background: "#fff",
            border: "1px solid rgba(11,11,15,0.06)",
            borderRadius: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: "#BEF264",
                boxShadow: "0 0 0 4px rgba(190,242,100,0.3)",
              }}
            />
            {currentValue ? (
              <span>
                <strong style={{ color: "#0B0B0F" }}>Selected</strong>
                {selectedLangLabel && isLanguageStep && (
                  <span style={{ color: "#6B7280" }}> · {selectedLangLabel}</span>
                )}
              </span>
            ) : (
              <span style={{ color: "#9CA3AF" }}>Nothing selected yet</span>
            )}
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                disabled={submitting}
                style={{
                  height: 44,
                  padding: "0 16px",
                  border: "1px solid rgba(11,11,15,0.1)",
                  background: "#fff",
                  borderRadius: 12,
                  fontFamily: "inherit",
                  fontSize: 14,
                  color: "#0B0B0F",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  opacity: submitting ? 0.5 : 1,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                Back
              </button>
            )}
            <button
              type="button"
              onClick={handleContinue}
              disabled={!currentValue || submitting}
              style={{
                height: 44,
                padding: "0 22px",
                border: "none",
                borderRadius: 12,
                background: "#0B0B0F",
                color: "#fff",
                fontFamily: "inherit",
                fontSize: 14,
                fontWeight: 500,
                cursor: !currentValue || submitting ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                opacity: !currentValue || submitting ? 0.5 : 1,
                boxShadow: "0 1px 0 rgba(255,255,255,0.08) inset, 0 8px 24px -8px rgba(11,11,15,0.45)",
              }}
            >
              {submitting ? "Saving…" : isLast ? "Finish" : "Continue"}
              {!submitting && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
