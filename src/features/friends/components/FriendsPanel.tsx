"use client";

import AddFriendForm from "@/features/friends/components/AddFriendForm";
import FriendsProgressList from "@/features/friends/components/FriendsProgressList";
import PendingRequestsList from "@/features/friends/components/PendingRequestsList";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

// Composite section for the Profile page. Calm + productivity-oriented —
// no feed, no follow counts, just "who's grinding alongside you".
export default function FriendsPanel() {
  return (
    <section
      style={{
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 20,
        padding: "22px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <header style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ ...MONO, fontSize: 11, color: "#6B7280", letterSpacing: "0.08em" }}>
          FRIENDS
        </div>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em" }}>
          Learn alongside people you know
        </h2>
      </header>

      <AddFriendForm />
      <PendingRequestsList />
      <FriendsProgressList />
    </section>
  );
}
