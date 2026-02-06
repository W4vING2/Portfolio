import Link from "next/link";
import { cn } from "@/shared/lib/cn";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "primary", className, children }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-brand-500 text-white shadow-glow hover:-translate-y-0.5 hover:bg-brand-600"
      : "border border-white/30 bg-white/20 text-foreground hover:-translate-y-0.5 hover:bg-white/40 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10";

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition";

  if (href) {
    return (
      <Link href={href} className={cn(base, styles, className)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cn(base, styles, className)} type="button">
      {children}
    </button>
  );
}
