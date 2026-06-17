const STATS = [
  { value: 89, suffix: "%", label: "Avg. lead → meeting rate" },
  { value: 17, suffix: "×", label: "Fewer browser tabs open" },
  { value: 60, suffix: "s", label: "From signup to first lead" },
  { value: 24, suffix: "/7", label: "Market scanning, always on" },
];

export function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center" data-reveal>
            <p
              className="text-4xl font-extrabold tracking-tight"
              data-count={s.value}
              data-suffix={s.suffix}
            >
              0{s.suffix}
            </p>
            <p className="mt-1 text-sm text-zinc-500">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
