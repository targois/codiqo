"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useCreateCollaborativeChallenge } from "@/features/collaborative-challenges/hooks/useCollaborativeChallenges";
import { showErrorToast, showSuccessToast } from "@/shared/ui/toast";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

// Mirror the backend's validation bounds so the form can't even submit an
// out-of-range payload: xpGoal must be an integer in [10, 5000] and
// expiresAt must be at least 1 day in the future.
const XP_MIN = 10;
const XP_MAX = 5000;
const MIN_DAYS = 1;
const MAX_DAYS = 30;
const DEFAULT_TARGET = 100;
const DEFAULT_DAYS = 2;

export default function CreateChallengeForm() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [xpGoal, setXpGoal] = useState(DEFAULT_TARGET);
  const [days, setDays] = useState(DEFAULT_DAYS);
  const { mutate, isPending } = useCreateCollaborativeChallenge();

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          alignSelf: "flex-start",
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          height: 38,
          padding: "0 16px",
          border: "1px dashed rgba(11,11,15,0.18)",
          borderRadius: 10,
          background: "transparent",
          color: "#0B0B0F",
          fontSize: 13,
          fontWeight: 500,
          fontFamily: "inherit",
          cursor: "pointer",
        }}
      >
        <Plus size={14} strokeWidth={2} />
        New challenge
      </button>
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    // Clamp to backend bounds defensively (the input min/max already
    // prevents most cases, but pasted values can slip through).
    const safeXp = Math.max(XP_MIN, Math.min(XP_MAX, Math.round(xpGoal)));
    const safeDays = Math.max(MIN_DAYS, Math.min(MAX_DAYS, Math.round(days)));
    const expiresAt = new Date(
      Date.now() + safeDays * 24 * 60 * 60 * 1000,
    ).toISOString();

    mutate(
      {
        title: trimmed,
        xpGoal: safeXp,
        expiresAt,
      },
      {
        onSuccess: () => {
          showSuccessToast("Challenge created");
          setOpen(false);
          setTitle("");
          setXpGoal(DEFAULT_TARGET);
          setDays(DEFAULT_DAYS);
        },
        onError: (err) => {
          showErrorToast(err, "Couldn't create the challenge.");
        },
      },
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.08)",
        borderRadius: 14,
        padding: "16px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.08em" }}>
        NEW CHALLENGE
      </div>

      <Field label="Title">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Reach 100 XP together"
          required
          style={inputStyle}
        />
      </Field>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Field label={`XP goal (${XP_MIN}–${XP_MAX})`}>
          <input
            type="number"
            min={XP_MIN}
            max={XP_MAX}
            step={10}
            value={xpGoal}
            onChange={(e) => setXpGoal(Number(e.target.value))}
            style={inputStyle}
          />
        </Field>
        <Field label="Days until deadline">
          <input
            type="number"
            min={MIN_DAYS}
            max={MAX_DAYS}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            style={inputStyle}
          />
        </Field>
      </div>

      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <button
          type="button"
          onClick={() => setOpen(false)}
          disabled={isPending}
          style={{
            height: 36,
            padding: "0 14px",
            border: "1px solid rgba(11,11,15,0.1)",
            borderRadius: 9,
            background: "#fff",
            color: "#0B0B0F",
            fontSize: 13,
            fontFamily: "inherit",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending || title.trim().length === 0}
          style={{
            height: 36,
            padding: "0 16px",
            border: "none",
            borderRadius: 9,
            background: "#0B0B0F",
            color: "#fff",
            fontSize: 13,
            fontWeight: 500,
            fontFamily: "inherit",
            cursor: isPending ? "not-allowed" : "pointer",
            opacity: isPending || title.trim().length === 0 ? 0.55 : 1,
          }}
        >
          {isPending ? "Creating…" : "Create"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <span style={{ ...MONO, fontSize: 10.5, color: "#9CA3AF", letterSpacing: "0.06em" }}>
        {label}
      </span>
      {children}
    </label>
  );
}

const inputStyle: React.CSSProperties = {
  height: 36,
  padding: "0 12px",
  border: "1px solid rgba(11,11,15,0.1)",
  borderRadius: 9,
  background: "#fff",
  fontSize: 13,
  fontFamily: "inherit",
  color: "#0B0B0F",
  outline: "none",
};
