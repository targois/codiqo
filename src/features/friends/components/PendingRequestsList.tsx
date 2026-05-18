"use client";

import { Check, Clock, X } from "lucide-react";
import {
  useAcceptFriendRequest,
  usePendingFriendRequests,
  useRejectFriendRequest,
} from "@/features/friends/hooks/useFriends";
import type { PendingFriendRequest } from "@/features/friends/types";
import Avatar from "@/features/friends/components/Avatar";
import { showErrorToast, showSuccessToast } from "@/shared/ui/toast";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

export default function PendingRequestsList() {
  const { data, isLoading } = usePendingFriendRequests();

  const received = (data ?? []).filter((r) => r.direction === "received");
  const sent = (data ?? []).filter((r) => r.direction === "sent");

  if (!isLoading && received.length === 0 && sent.length === 0) {
    return null;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {received.length > 0 && (
        <Group title="INCOMING">
          {received.map((req, index) => (
            <ReceivedRow
              key={`received-${req.id || req.username || "anon"}-${index}`}
              request={req}
            />
          ))}
        </Group>
      )}
      {sent.length > 0 && (
        <Group title="OUTGOING">
          {sent.map((req, index) => (
            <SentRow
              key={`sent-${req.id || req.username || "anon"}-${index}`}
              request={req}
            />
          ))}
        </Group>
      )}
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ ...MONO, fontSize: 10.5, color: "#9CA3AF", letterSpacing: "0.08em" }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function ReceivedRow({ request }: { request: PendingFriendRequest }) {
  const accept = useAcceptFriendRequest();
  const reject = useRejectFriendRequest();
  const busy = accept.isPending || reject.isPending;

  function handleAccept() {
    accept.mutate(
      { friendshipId: request.id },
      {
        onSuccess: () => showSuccessToast(`@${request.username} is now your friend`),
        onError: (err) => showErrorToast(err, "Couldn't accept the request."),
      },
    );
  }

  function handleReject() {
    reject.mutate(
      { friendshipId: request.id },
      {
        onError: (err) => showErrorToast(err, "Couldn't reject the request."),
      },
    );
  }

  return (
    <Row request={request}>
      <button
        onClick={handleAccept}
        disabled={busy}
        style={{
          ...iconButtonStyle,
          background: "rgba(190,242,100,0.16)",
          color: "#65A30D",
        }}
        aria-label="Accept friend request"
      >
        <Check size={14} strokeWidth={2.4} />
      </button>
      <button
        onClick={handleReject}
        disabled={busy}
        style={{
          ...iconButtonStyle,
          background: "rgba(11,11,15,0.04)",
          color: "#6B7280",
        }}
        aria-label="Reject friend request"
      >
        <X size={14} strokeWidth={2.4} />
      </button>
    </Row>
  );
}

function SentRow({ request }: { request: PendingFriendRequest }) {
  return (
    <Row request={request}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          ...MONO,
          fontSize: 11,
          color: "#9CA3AF",
          padding: "4px 10px",
          borderRadius: 999,
          background: "rgba(11,11,15,0.04)",
        }}
      >
        <Clock size={11} strokeWidth={1.8} />
        Pending
      </span>
    </Row>
  );
}

function Row({
  request,
  children,
}: {
  request: PendingFriendRequest;
  children: React.ReactNode;
}) {
  const name = request.displayName ?? request.username;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 12px",
        background: "#fff",
        border: "1px solid rgba(11,11,15,0.06)",
        borderRadius: 12,
      }}
    >
      <Avatar
        username={request.username}
        displayName={request.displayName}
        avatarUrl={request.avatarUrl}
        size={36}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500, letterSpacing: "-0.01em" }}>{name}</div>
        <div style={{ ...MONO, fontSize: 11, color: "#9CA3AF" }}>@{request.username}</div>
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>{children}</div>
    </div>
  );
}

const iconButtonStyle: React.CSSProperties = {
  width: 32,
  height: 32,
  border: "none",
  borderRadius: 8,
  display: "grid",
  placeItems: "center",
  cursor: "pointer",
  fontFamily: "inherit",
};
