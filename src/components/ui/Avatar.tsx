interface Props {
  initials: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-11 w-11 text-base",
};

export default function Avatar({ initials, size = "md", className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-brand font-semibold text-canvas ${sizes[size]} ${className}`}
    >
      {initials.slice(0, 2).toUpperCase()}
    </span>
  );
}
