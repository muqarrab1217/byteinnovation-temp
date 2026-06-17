export function AnnouncementBar() {
  return (
    <div className="w-full bg-ink text-xs text-white sm:text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center">
        <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-coral-500" />
        <span className="text-white/80">
          New: Visual Lead Discovery — upload a logo, get lookalike prospects.
        </span>
        <a
          href="#features"
          className="hidden font-semibold text-white transition-colors hover:text-coral-400 sm:inline"
        >
          Learn more →
        </a>
      </div>
    </div>
  );
}
