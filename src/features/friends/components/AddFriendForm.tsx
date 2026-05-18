"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { useSendFriendRequest } from "@/features/friends/hooks/useFriends";
import { showErrorToast, showSuccessToast } from "@/shared/ui/toast";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

export default function AddFriendForm() {
  const [username, setUsername] = useState("");
  const { mutate, isPending } = useSendFriendRequest();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;
    mutate(
      { username: trimmed },
      {
        onSuccess: () => {
          showSuccessToast(`Friend request sent to @${trimmed}`);
          setUsername("");
        },
        onError: (err) => {
          showErrorToast(err, "Couldn't send the friend request.");
        },
      },
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 12,
        padding: "8px 8px 8px 14px",
      }}
    >
      <span style={{ ...MONO, fontSize: 12, color: "#9CA3AF" }}>@</span>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="username"
        autoComplete="off"
        spellCheck={false}
        style={{
          flex: 1,
          minWidth: 0,
          border: "none",
          outline: "none",
          background: "transparent",
          fontSize: 14,
          fontFamily: "inherit",
          color: "#0B0B0F",
          padding: "6px 0",
        }}
      />
      <button
        type="submit"
        disabled={isPending || username.trim().length === 0}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          height: 36,
          padding: "0 14px",
          border: "none",
          borderRadius: 9,
          background: "#0B0B0F",
          color: "#fff",
          fontSize: 13,
          fontWeight: 500,
          fontFamily: "inherit",
          cursor: isPending ? "not-allowed" : "pointer",
          opacity: isPending || username.trim().length === 0 ? 0.55 : 1,
        }}
      >
        <UserPlus size={14} strokeWidth={2} />
        {isPending ? "Sending…" : "Add"}
      </button>
    </form>
  );
}
