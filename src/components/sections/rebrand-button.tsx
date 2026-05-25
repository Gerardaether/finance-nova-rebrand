import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RebrandButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  variant?: "primary" | "ghost-dark";
};

const variantClasses = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-[4px] bg-fn-gold px-7 py-4 text-sm font-semibold text-fn-dark transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(201,169,97,0.3)]",
  "ghost-dark":
    "inline-flex items-center justify-center gap-2 rounded-[4px] border border-white/10 bg-transparent px-7 py-4 text-sm font-medium text-white transition duration-200 hover:border-fn-gold hover:text-fn-gold",
} as const;

export function RebrandButton({
  children,
  className,
  href,
  variant = "primary",
}: RebrandButtonProps) {
  const classes = cn(variantClasses[variant], className);

  if (!href) {
    return <button className={classes}>{children}</button>;
  }

  if (href.startsWith("mailto:")) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}
