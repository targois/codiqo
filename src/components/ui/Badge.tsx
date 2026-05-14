type Variant = "default" | "brand" | "accent" | "warm" | "danger" | "muted" | "dark";

interface Props {
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
}

const variants: Record<Variant, string> = {
  default: "bg-zinc-100 text-zinc-700",
  brand:   "bg-brand-dim text-brand",
  accent:  "bg-accent text-ink",
  warm:    "bg-warm/15 text-amber-700",
  danger:  "bg-red-50 text-danger",
  muted:   "bg-zinc-100 text-ink-secondary",
  dark:    "bg-ink text-canvas",
};

export default function Badge({ variant = "default", children, className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
