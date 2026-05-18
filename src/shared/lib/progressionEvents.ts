// Lightweight event bus so completion flows (lesson, challenge, quiz) can
// signal the NotificationOrchestrator and the React Query layer without
// importing them. Anything that mutates user progression should fire one
// of these — listeners decide what to refetch.

export type ProgressionEventType =
  | "lesson-completed"
  | "challenge-completed"
  | "skill-recorded"
  | "review-rated";

const EVENT_NAME = "codiqo:progression";

export interface ProgressionEventDetail {
  type: ProgressionEventType;
}

export function emitProgressionEvent(type: ProgressionEventType): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ProgressionEventDetail>(EVENT_NAME, { detail: { type } }),
  );
}

export function onProgressionEvent(
  handler: (detail: ProgressionEventDetail) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = (event: Event) => {
    const custom = event as CustomEvent<ProgressionEventDetail>;
    handler(custom.detail);
  };
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}
