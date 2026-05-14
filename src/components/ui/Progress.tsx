interface Props {
  value: number; // 0–100
  className?: string;
  trackClassName?: string;
  barClassName?: string;
}

export default function Progress({
  value,
  className = "",
  trackClassName = "",
  barClassName = "",
}: Props) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 ${trackClassName} ${className}`}
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ${barClassName || "bg-brand"}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
