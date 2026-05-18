// How urgent does this review feel right now? Drives copy + accent color so
// users sense which items are "calm reminder" vs "about to slip".

export type ReviewUrgency = "calm" | "due" | "at-risk";

export function reviewUrgency(nextReviewAt: string, now: Date = new Date()): ReviewUrgency {
  const due = new Date(nextReviewAt).getTime();
  const hoursUntilDue = (due - now.getTime()) / (1000 * 60 * 60);
  if (hoursUntilDue > 24) return "calm";
  if (hoursUntilDue > -24) return "due";
  return "at-risk";
}

export const URGENCY_LABEL: Record<ReviewUrgency, string> = {
  calm: "Scheduled",
  due: "Due today",
  "at-risk": "At risk of being forgotten",
};

export const URGENCY_TONE: Record<ReviewUrgency, { fg: string; bg: string }> = {
  calm:      { fg: "#22D3EE", bg: "rgba(34,211,238,0.12)" },
  due:       { fg: "#BEF264", bg: "rgba(190,242,100,0.14)" },
  "at-risk": { fg: "#FBBF24", bg: "rgba(251,191,36,0.16)" },
};
