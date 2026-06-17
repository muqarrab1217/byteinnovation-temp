"use client";

export function Cta() {
  return (
    <section id="cta" className="relative overflow-hidden bg-ink py-20 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-coral-600/40 to-orange-500/30 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6" data-reveal>
        <p className="text-sm font-bold uppercase tracking-widest text-coral-400">
          Your new business era starts here
        </p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
          Stop guessing. Start converting.
        </h2>
        <p className="mt-5 text-lg text-white/70">
          Connect with qualified prospects in under 60 seconds. No credit card, no
          cold calling.
        </p>
        <form
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="cta-email" className="sr-only">
            Work email
          </label>
          <input
            id="cta-email"
            type="email"
            required
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/40 focus:border-coral-400 focus:outline-none focus:ring-2 focus:ring-coral-500/40"
          />
          <button
            type="submit"
            className="cursor-pointer whitespace-nowrap rounded-xl bg-coral-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-coral-700"
          >
            Get started
          </button>
        </form>
        <p className="mt-3 text-xs text-white/40">
          Start generating leads in under 60 seconds.
        </p>
      </div>
    </section>
  );
}
