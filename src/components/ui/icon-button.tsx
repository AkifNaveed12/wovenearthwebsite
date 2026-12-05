import { type ButtonHTMLAttributes } from "react";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Accessible label — required for icon-only controls */
  label: string;
  /** Visual indication that this control is demo-only and not yet functional */
  demoOnly?: boolean;
};

export function IconButton({
  label,
  demoOnly = false,
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      aria-label={label}
      title={demoOnly ? `${label} (not yet functional)` : label}
      className={[
        "relative flex items-center justify-center",
        "h-9 w-9 rounded-sm",
        "text-[var(--color-text-primary)]",
        "hover:bg-[var(--color-surface-muted)]",
        "transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        demoOnly ? "cursor-not-allowed opacity-70" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...(demoOnly ? { "aria-disabled": true, tabIndex: -1 } : {})}
      {...props}
    >
      {children}
    </button>
  );
}
