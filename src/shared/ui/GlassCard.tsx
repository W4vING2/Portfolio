import { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/30 bg-white/40 p-6 shadow-glass backdrop-blur-xl",
        "transition hover:border-white/60 hover:bg-white/60",
        "dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10",
        className
      )}
    >
      {children}
    </div>
  );
}
