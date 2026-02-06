"use client";

export default function Error({
  error: _error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <div className="flex max-w-md flex-col items-center gap-4 rounded-3xl border border-white/30 bg-white/40 p-8 text-center shadow-glass backdrop-blur">
        <h2 className="text-2xl font-semibold">Something went wrong</h2>
        <p className="text-sm text-muted">
          The page hit a snag. Please try again or refresh.
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
