export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-[#8400ff]/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-1/4 h-64 w-64 rounded-full bg-[#d400ff]/10 blur-3xl" />

      <div className="relative flex flex-col items-center gap-5 text-center">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-full border-2 border-border border-t-[#8400ff] border-r-[#d400ff]"
          />
          <img
            src="/favico.png"
            alt=""
            className="h-9 w-9 rounded-full object-cover shadow-sm"
          />
        </div>

        <div>
          <p className="text-sm font-semibold tracking-[-0.01em] text-foreground">
            Loading portfolio…
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Preparing projects and content
          </p>
        </div>

        <div className="h-1 w-40 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-[#6366f1] via-[#8400ff] to-[#d400ff]" />
        </div>
      </div>
    </div>
  );
}
