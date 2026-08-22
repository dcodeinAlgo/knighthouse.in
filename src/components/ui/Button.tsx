import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "btn-shine border border-bronze/70 bg-bronze/15 text-cream hover:border-gold hover:bg-bronze/25 hover:shadow-[0_0_28px_rgba(184,149,106,0.22)]",
  ghost:
    "border border-parchment/25 bg-transparent text-parchment hover:border-gold/70 hover:text-gold",
} as const;

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-12 w-full items-center justify-center px-7 text-[0.72rem] tracking-[0.22em] uppercase transition-colors duration-300 sm:w-auto",
    variants[variant],
    className,
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    const opensAway = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(opensAway ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
