import { forwardRef, type InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { error, className = "", ...props },
  ref
) {
  return (
    <input
      ref={ref}
      className={[
        "block w-full rounded-xl border bg-canvas px-4 py-3 text-sm text-ink",
        "placeholder:text-ink-tertiary",
        "focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent",
        "transition-colors",
        error
          ? "border-danger focus:ring-danger"
          : "border-zinc-200 hover:border-zinc-300",
        className,
      ].join(" ")}
      {...props}
    />
  );
});

export default Input;
