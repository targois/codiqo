import { BookOpen, Clock, Flame, Star } from "lucide-react";
import type { ForYouStats, ForYouUser } from "@/features/for-you/types";

interface Props {
  stats: ForYouStats;
  user: ForYouUser;
}

export default function StatsCard({ stats, user }: Props) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-canvas p-6">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-ink-tertiary">
        All-time Stats
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        <Tile icon={<BookOpen size={13} className="text-brand" />} label="Lessons" value={stats.completedLessons} />
        <Tile icon={<Clock size={13} className="text-ink-secondary" />} label="Minutes" value={stats.totalMinutesLearned} />
        <Tile icon={<Star size={13} className="text-warm" />} label="XP" value={user.xp} />
        <Tile icon={<Flame size={13} className="text-warm" />} label="Streak" value={user.streak} unit="days" />
      </div>
    </div>
  );
}

function Tile({
  icon,
  label,
  value,
  unit,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit?: string;
}) {
  return (
    <div className="rounded-xl bg-zinc-50 px-3.5 py-3.5">
      <div className="flex items-center gap-1.5 mb-1.5">{icon}<span className="text-xs text-ink-secondary">{label}</span></div>
      <p
        className="text-xl font-bold text-ink"
        style={{ fontFamily: "var(--font-jetbrains, monospace)" }}
      >
        {value}
        {unit && <span className="ml-1 text-xs font-normal text-ink-tertiary">{unit}</span>}
      </p>
    </div>
  );
}
