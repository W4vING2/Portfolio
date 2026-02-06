import { cn } from "@/shared/lib/cn";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-full border border-white/40 bg-white/40 px-3 py-1 text-xs font-medium text-foreground/80 backdrop-blur",
        "dark:border-white/10 dark:bg-white/5",
        className
      )}
    >
      {children}
    </span>
  );
}
