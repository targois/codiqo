import { Trophy } from "lucide-react";

export default function EmptyLessonsState() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-8 text-center text-canvas"
      style={{
        background: "#0B0B0F",
        backgroundImage:
          "radial-gradient(ellipse 60% 50% at 100% 100%, rgba(79,70,229,0.3) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 0% 0%, rgba(190,242,100,0.1) 0%, transparent 65%)",
      }}
    >
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 mx-auto">
        <Trophy size={28} className="text-warm" />
      </span>
      <h2 className="mt-4 text-xl font-bold text-canvas">
        You&apos;re all caught up!
      </h2>
      <p className="mt-2 text-sm text-zinc-400 max-w-xs mx-auto">
        You&apos;ve completed every available lesson. New content is on its way — check back soon.
      </p>
    </div>
  );
}
