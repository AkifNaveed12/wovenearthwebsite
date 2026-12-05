import { type ButtonHTMLAttributes } from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * When `as="link"` and `href` is provided, renders a Next.js <Link>.
   * Otherwise renders a <button>.
   */
  as?: "button" | "link";
  href?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-text-primary)] text-white hover:bg-[#2a2a2a] active:bg-[#333]",
  outline:
    "border border-[var(--color-text-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] active:bg-[var(--color-surface-subtle)]",
  ghost:
    "text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] active:bg-[var(--color-surface-subtle)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-widest",
  md: "px-6 py-3 text-xs tracking-widest",
};

function getClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  extra?: string,
) {
  return [
    "inline-flex items-center justify-center font-medium uppercase",
    "transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    variantClasses[variant],
    sizeClasses[size],
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  as,
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  const cls = getClassName(variant, size, className);

  if (as === "link" && href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
