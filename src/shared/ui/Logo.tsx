import { cn } from "@/shared/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-semibold", className)}>
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-glow">
        DV
      </span>
      <div className="flex flex-col leading-none">
        <span className="text-sm text-foreground">Danila Vaganov</span>
        <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
          Frontend
        </span>
      </div>
    </div>
  );
}
