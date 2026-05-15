"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import { completeOnboarding } from "@/features/onboarding/api/onboardingApi";
import {
  dailyTimeStep,
  languageStep,
  levelStep,
} from "@/features/onboarding/constants/onboardingOptions";
import type {
  CompleteOnboardingPayload,
  DailyLearningTime,
  ProgrammingLanguage,
  UserLearningLevel,
} from "@/features/onboarding/types";
import { showErrorToast, showSuccessToast } from "@/shared/ui/toast";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

type Selections = {
  selectedLanguage: ProgrammingLanguage | null;
  currentLevel: UserLearningLevel | null;
  dailyTime: DailyLearningTime | null;
};

const STEPS = [languageStep, levelStep, dailyTimeStep];
const STEP_LABELS = ["Language", "Level", "Schedule"];
const TOTAL = STEPS.length;

type LangChip = { bg: string; fg: string; name: string; sub: string; level: string; logo: React.ReactNode; soon?: boolean };

const LANG_CHIPS: Record<string, LangChip> = {
  PYTHON:     { bg: "#3776AB", fg: "#fff", name: "Python",     sub: "AI, data, automation",        level: "Beginner-friendly", logo: <PythonLogo /> },
  TYPESCRIPT: { bg: "#3178C6", fg: "#fff", name: "TypeScript", sub: "JavaScript, but typed",        level: "Intermediate",      logo: <TypeScriptLogo />, soon: true },
  JAVASCRIPT: { bg: "#F7DF1E", fg: "#0B0B0F", name: "JavaScript", sub: "The language of the web",  level: "Beginner-friendly", logo: <JavaScriptLogo />, soon: true },
  HTML_CSS:   { bg: "#E34F26", fg: "#fff", name: "HTML & CSS", sub: "Build interfaces from scratch", level: "Beginner-friendly", logo: <HtmlLogo />, soon: true },
  GO:         { bg: "#00ADD8", fg: "#fff", name: "Go",         sub: "Backend & infrastructure",     level: "Intermediate",      logo: <GoLogo />, soon: true },
  SQL:        { bg: "#336791", fg: "#fff", name: "SQL",        sub: "Talk to databases",            level: "Beginner-friendly", logo: <SqlLogo />, soon: true },
  RUST:       { bg: "#CE412B", fg: "#fff", name: "Rust",       sub: "Fast, safe, low-level",        level: "Advanced",          logo: <RustLogo />, soon: true },
  SWIFT:      { bg: "#F05138", fg: "#fff", name: "Swift",      sub: "Native iOS apps",             level: "Intermediate",      logo: <SwiftLogo />, soon: true },
};

const LANG_ORDER = ["PYTHON", "TYPESCRIPT", "JAVASCRIPT", "HTML_CSS", "GO", "SQL", "RUST", "SWIFT"];

export default function OnboardingFunnel() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<Selections>({
    selectedLanguage: null,
    currentLevel: null,
    dailyTime: null,
  });
  const [submitting, setSubmitting] = useState(false);

  const selectionKeys: (keyof Selections)[] = [
    "selectedLanguage",
    "currentLevel",
    "dailyTime",
  ];

  const currentKey = selectionKeys[step];
  const currentStep = STEPS[step];
  const currentValue = selections[currentKey];
  const isLast = step === TOTAL - 1;
  const percent = Math.round(((step + 1) / TOTAL) * 100);
  const isLanguageStep = step === 0;

  function selectOption(value: string) {
    if (isLanguageStep && value !== "PYTHON") return;
    setSelections((prev) => ({ ...prev, [currentKey]: value }));
  }

  async function handleContinue() {
    if (!currentValue) return;
    if (!isLast) {
      setStep((s) => s + 1);
      return;
    }
    const payload: CompleteOnboardingPayload = {
      ...(selections as { selectedLanguage: ProgrammingLanguage; currentLevel: UserLearningLevel; dailyTime: DailyLearningTime }),
      learningGoal: "JUST_FOR_FUN",
      preferredFormat: "MIXED",
    };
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
    ? LANG_CHIPS[selections.selectedLanguage]?.name ?? selections.selectedLanguage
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
          padding: "28px 80px 24px",
          maxWidth: 1100,
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: 24,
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
              const isSelectable = key === "PYTHON";

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => isSelectable && selectOption(key)}
                  disabled={!isSelectable}
                  style={{
                    position: "relative",
                    background: "#fff",
                    border: selected ? "1px solid #0B0B0F" : "1px solid rgba(11,11,15,0.08)",
                    borderRadius: 16,
                    padding: "16px 16px 18px",
                    textAlign: "left",
                    fontFamily: "inherit",
                    color: "#0B0B0F",
                    cursor: isSelectable ? "pointer" : "default",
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
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        display: "grid",
                        placeItems: "center",
                        background: chip.bg,
                        color: chip.fg,
                        flexShrink: 0,
                      }}
                    >
                      {chip.logo}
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

                  <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" }}>{chip.name}</div>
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

/* ─── Language SVG logos ─────────────────────────────── */

function PythonLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 256 255" fill="none">
      <path d="M126.9 0C62.2 0 66 27.3 66 27.3l.1 28.3h62v8.5H41.6S0 59 0 128.5c0 69.4 38.4 67 38.4 67h22.9v-32.3s-1.2-38.4 37.8-38.4h65.1s36.6.6 36.6-35.4V36.6S205.8 0 126.9 0zm-36.3 21.1c6.5 0 11.8 5.3 11.8 11.8s-5.3 11.8-11.8 11.8-11.8-5.3-11.8-11.8 5.3-11.8 11.8-11.8z" fill="#387EB8"/>
      <path d="M129.1 255c64.7 0 60.9-27.3 60.9-27.3l-.1-28.3h-62v-8.5h86.5s41.6 5.1 41.6-64.4c0-69.4-38.4-67-38.4-67h-22.9v32.3s1.2 38.4-37.8 38.4H91.8s-36.6-.6-36.6 35.4v59.8S50.2 255 129.1 255zm36.3-21.1c-6.5 0-11.8-5.3-11.8-11.8s5.3-11.8 11.8-11.8 11.8 5.3 11.8 11.8-5.3 11.8-11.8 11.8z" fill="#FFE052"/>
    </svg>
  );
}

function TypeScriptLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 400 400" fill="none">
      <rect width="400" height="400" rx="20" fill="#3178C6"/>
      <path d="M0 200V400h400V0H0v200zm334-4v21h-66v187h-47V217h-66v-21h179z" fill="#fff"/>
    </svg>
  );
}

function JavaScriptLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 630 630" fill="none">
      <rect width="630" height="630" fill="#F7DF1E"/>
      <path d="M423 492c8 13 18 23 37 23 15 0 25-8 25-18 0-13-10-17-28-25l-10-4c-27-12-45-26-45-57 0-28 22-50 56-50 24 0 42 9 54 31l-30 19c-6-12-13-16-24-16-11 0-18 7-18 16 0 11 7 15 24 23l10 4c32 14 50 28 50 59 0 34-27 52-63 52-35 0-58-17-69-39l32-18zm-171 3c6 10 11 19 24 19 12 0 19-5 19-23V329h39v163c0 38-22 55-55 55-29 0-46-15-55-33l28-19z" fill="#0B0B0F"/>
    </svg>
  );
}

function HtmlLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 512 512" fill="none">
      <path d="M108 0l36 404 112 31 112-31 36-404H108z" fill="#E34F26"/>
      <path d="M256 32v410l90-25L378 32H256z" fill="#EF652A"/>
      <path d="M256 288l-74-20-5-57h-47l10 108 116 32v-63zm74-77H256v62l69 19 6-81z" fill="#fff"/>
      <path d="M182 192h-47l3 35h72v-35h-28zm5 60H142l7 73 107 30v-63l-69-19v-21z" fill="#EBEBEB"/>
    </svg>
  );
}

function GoLogo() {
  return (
    <svg width="22" height="22" viewBox="0 0 207 78" fill="none">
      <path d="M16 24c-.4 0-.5-.2-.3-.5l2-2.6c.2-.3.7-.5 1.1-.5h36.2c.4 0 .5.3.3.6l-1.6 2.5c-.2.3-.7.6-1 .6L16 24zM1 33.3c-.4 0-.5-.2-.3-.5l2-2.6c.2-.3.7-.5 1.1-.5h46.2c.4 0 .6.3.5.6l-.8 2.4c-.1.4-.5.6-.9.6L1 33.3zM25.4 42.6c-.4 0-.5-.3-.3-.6l1.3-2.5c.2-.3.6-.6 1-.6H44c.4 0 .6.3.6.7l-.2 2.4c0 .4-.4.7-.7.7l-18.3-.1zM129.3 22.4c-6.3 1.7-10.6 2.9-16.8 4.6-1.5.4-1.6.5-2.9-1-1.5-1.7-2.6-2.8-4.7-3.8-6.3-3.1-12.4-2.2-18.1 1.5-6.8 4.4-10.3 10.9-10.2 19 .1 8 5.6 14.6 13.5 15.7 6.8.9 12.5-1.5 17-6.6.9-1.1 1.7-2.3 2.7-3.7H90.3c-2.1 0-2.6-1.3-1.9-3 1.3-3.1 3.7-8.3 5.1-10.9.3-.6 1-.9 1.6-.9h39.6c-.2 2.7-.2 5.4-.6 8.1-1.1 7.2-3.8 13.8-8.2 19.6-7.2 9.5-16.6 15.4-28.5 17-9.8 1.3-18.9-.6-26.9-6.6-7.4-5.6-11.6-13-12.7-22.2-1.3-10.9 1.9-20.7 8.5-29.3C73.1 9.8 83.1 4.1 95.3 2.6c10-.9 19.4 1.3 27.4 7.9 5.2 4.3 8.6 9.7 10.3 16.1.4.9 0 1.3-.7 1.8z" fill="#00ACD7"/>
      <path d="M162 44.4c-9.1-.2-17.4-2.8-24.4-8.8-5.9-5.1-9.6-11.6-10.8-19.3-1.8-11.3 1.3-21.3 8.1-30.1 7.3-9.5 17-15.5 29-17.6 10.4-1.8 20.2-.4 29 5.7 8 5.6 13 13.2 14.4 23 1.8 13.5-2.2 24.5-11.5 33.9-6.6 6.7-14.7 10.9-23.9 12.8-3.2.6-6.5.8-9.9.4zm23.8-40.4c-.1-1.3-.1-2.3-.3-3.3-1.8-9.9-10.9-15.5-20.4-13.3-9.3 2.1-15.3 8-17.5 17.4-1.8 7.8 2 15.7 9.2 18.9 5.5 2.4 11 2.1 16.3-.6 7.9-4.1 12.2-10.5 12.7-19.1z" fill="#00ACD7"/>
    </svg>
  );
}

function SqlLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M3 5v4c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>
      <path d="M3 9v4c0 1.66 4.03 3 9 3s9-1.34 9-3V9"/>
      <path d="M3 13v4c0 1.66 4.03 3 9 3s9-1.34 9-3v-4"/>
    </svg>
  );
}

function RustLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 106 106" fill="#fff">
      <path d="M52.5 10.7L27.7 24.5v27.7l24.8 13.8 24.8-13.8V24.5L52.5 10.7zm0 4.6l20 11.2v22.4l-20 11.2-20-11.2V26.5l20-11.2z"/>
      <path d="M52.5 0L0 30v60l52.5 30L105 90V30L52.5 0zm0 5.8L99.2 32v56L52.5 114 5.8 88V32L52.5 5.8z"/>
    </svg>
  );
}

function SwiftLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 256 256" fill="none">
      <path d="M255.9 190.4c0 35.9-29.1 65-65 65H65C29.1 255.4 0 226.3 0 190.4V65C0 29.1 29.1 0 65 0h125.9c35.9 0 65 29.1 65 65v125.4z" fill="#F05138"/>
      <path d="M185.5 137.9c.5-.7 1-1.5 1.5-2.2 13.3-21.2 11.2-48.6-4.8-66.9 4.5 17-3.5 35.3-16.6 47.4-1.3 1.2-2.1.8-2.1-.8V114c0-20.4-12.9-43.7-32.2-55.1 5.6 12.6 3.4 27.6-4.1 39-1 1.5-2.2 3-3.5 4.4-1.3 1.4-2.6.6-2.6-.8 0-10.2-4-21.5-11.2-30.4-7 9.5-7.9 22.3-5.6 33.7 1 4.9 2.7 9.6 5.1 14-.9.4-1.8.8-2.7 1.2-28.3 13.4-42.3-7.1-46.7-12.7 2.3 26 18.7 50 43 61.1 22.1 10.1 46.5 7.8 67.3-5.4 14.7-9.2 28.5-24.5 35.2-25.1z" fill="#fff"/>
    </svg>
  );
}
