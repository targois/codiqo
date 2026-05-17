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

type LangChip = {
  /** Brand colour, used for an accent gradient — never as a flat fill. */
  accent: string;
  name: string;
  sub: string;
  level: string;
  logo: React.ReactNode;
  soon?: boolean;
};

const LANG_CHIPS: Record<string, LangChip> = {
  PYTHON:     { accent: "#3776AB", name: "Python",     sub: "AI, data, automation",         level: "Beginner-friendly", logo: <PythonLogo /> },
  TYPESCRIPT: { accent: "#3178C6", name: "TypeScript", sub: "JavaScript, but typed",         level: "Intermediate",      logo: <TypeScriptLogo />, soon: true },
  JAVASCRIPT: { accent: "#E6C200", name: "JavaScript", sub: "The language of the web",       level: "Beginner-friendly", logo: <JavaScriptLogo />, soon: true },
  HTML_CSS:   { accent: "#E34F26", name: "HTML & CSS", sub: "Build interfaces from scratch", level: "Beginner-friendly", logo: <HtmlLogo />, soon: true },
  GO:         { accent: "#00ADD8", name: "Go",         sub: "Backend & infrastructure",      level: "Intermediate",      logo: <GoLogo />, soon: true },
  SQL:        { accent: "#336791", name: "SQL",        sub: "Talk to databases",             level: "Beginner-friendly", logo: <SqlLogo />, soon: true },
  RUST:       { accent: "#CE412B", name: "Rust",       sub: "Fast, safe, low-level",         level: "Advanced",          logo: <RustLogo />, soon: true },
  SWIFT:      { accent: "#F05138", name: "Swift",      sub: "Native iOS apps",               level: "Intermediate",      logo: <SwiftLogo />, soon: true },
};

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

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
                        position: "relative",
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        display: "grid",
                        placeItems: "center",
                        background: `linear-gradient(140deg, ${hexToRgba(chip.accent, 0.16)} 0%, ${hexToRgba(chip.accent, 0.04)} 100%)`,
                        border: `1px solid ${hexToRgba(chip.accent, 0.28)}`,
                        boxShadow: "0 1px 0 rgba(255,255,255,0.7) inset",
                        color: chip.accent,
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

/* ─── Language icons ─────────────────────────────────────
   All icons are monochrome line glyphs that adopt their colour
   from the surrounding container via `currentColor`. They share
   a single 20px sizing and consistent stroke weight so the
   onboarding grid feels unified instead of pasted-together. */

const ICON_SIZE = 20;
const ICON_BOX = "0 0 24 24";

function PythonLogo() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox={ICON_BOX} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 4.5h4.5a3 3 0 0 1 3 3v3.5a3 3 0 0 1-3 3H10a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h4.5" />
      <path d="M15 19.5h-4.5a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3H14a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H9.5" opacity="0.4" />
      <circle cx="10" cy="6.5" r="0.6" fill="currentColor" />
      <circle cx="14" cy="17.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function TypeScriptLogo() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox={ICON_BOX} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <path d="M8 11h6" />
      <path d="M11 11v7" />
      <path d="M19 13c-.5-1-1.5-1.5-2.5-1.5-1 0-2 .5-2 1.5s1 1.5 2 1.8c1 .3 2.2.7 2.2 2-.1 1.2-1.1 1.7-2.2 1.7s-2.2-.5-2.7-1.5" />
    </svg>
  );
}

function JavaScriptLogo() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox={ICON_BOX} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <path d="M11 11v5.5c0 1-.5 1.5-1.5 1.5S8 17.5 8 16.7" />
      <path d="M19 13c-.5-1-1.5-1.5-2.5-1.5-1 0-2 .5-2 1.5s1 1.5 2 1.8c1 .3 2.2.7 2.2 2-.1 1.2-1.1 1.7-2.2 1.7s-2.2-.5-2.7-1.5" />
    </svg>
  );
}

function HtmlLogo() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox={ICON_BOX} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 8 5 12 9 16" />
      <polyline points="15 8 19 12 15 16" />
      <line x1="13.5" y1="6" x2="10.5" y2="18" opacity="0.55" />
    </svg>
  );
}

function GoLogo() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox={ICON_BOX} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10h6" />
      <path d="M2 13h7" opacity="0.6" />
      <path d="M4 16h5" opacity="0.4" />
      <circle cx="16" cy="13" r="4.5" />
      <circle cx="16" cy="13" r="1.4" fill="currentColor" />
    </svg>
  );
}

function SqlLogo() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox={ICON_BOX} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
      <path d="M5 11.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" opacity="0.55" />
    </svg>
  );
}

function RustLogo() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox={ICON_BOX} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4" opacity="0.55" />
    </svg>
  );
}

function SwiftLogo() {
  return (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox={ICON_BOX} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 12.5c2 2 5 3 8 3 1.6 0 3.2-.3 4.5-1-1 1.5-2.7 2.5-4.6 2.5-2.6 0-5.1-1.6-6.2-4z" fill="currentColor" />
      <path d="M16 6c2.5 3 3 7 1.5 10" />
      <path d="M11 5c1.5 3 1.2 6 .2 8" opacity="0.55" />
    </svg>
  );
}
