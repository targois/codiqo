import type { ReactNode } from "react";

interface Props {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Field({ label, htmlFor, error, hint, right, children, className = "" }: Props) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between">
        <label htmlFor={htmlFor} className="block text-sm font-medium text-ink">
          {label}
        </label>
        {right ?? (hint && <span className="text-xs text-ink-tertiary">{hint}</span>)}
      </div>
      {children}
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}
