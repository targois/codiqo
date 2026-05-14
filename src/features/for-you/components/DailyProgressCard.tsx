import { BookOpen } from "lucide-react";
import type { DailyProgress } from "@/features/for-you/types";
import Progress from "@/components/ui/Progress";

interface Props {
  dailyProgress: DailyProgress;
}

function getMotivation(completed: number, total: number): string {
  if (total === 0) return "No lessons available yet.";
  if (completed === 0) return "Start your first lesson today.";
  if (completed >= total) return "All done for today. Great work!";
  if (completed / total >= 0.5) return "Over halfway — keep the momentum.";
  return "You're building consistency.";
}

export default function DailyProgressCard({ dailyProgress }: Props) {
  const { completedLessons, totalLessons } = dailyProgress;
  const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-canvas p-6">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-dim">
          <BookOpen size={15} className="text-brand" />
        </span>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-tertiary">
          Today&apos;s Progress
        </p>
      </div>

      <div className="flex items-baseline gap-1 mb-3">
        <span
          className="text-4xl font-bold text-ink"
          style={{ fontFamily: "var(--font-jetbrains, monospace)" }}
        >
          {completedLessons}
        </span>
        <span className="text-sm text-ink-tertiary">/ {totalLessons}</span>
      </div>

      <Progress value={pct} barClassName="bg-brand" />

      <p className="mt-2.5 text-xs text-ink-secondary">
        {getMotivation(completedLessons, totalLessons)}
      </p>
    </div>
  );
}
