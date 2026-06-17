import { ArrowRight, Check, Play } from "lucide-react";
import { GridPattern } from "@/components/ui/grid-pattern";
import { GRID_SQUARES } from "@/lib/grid-squares";
import { PhoneMockup } from "./phone-mockup";

const TRUST = ["Live in under 60 seconds", "No credit card", "Syncs to your CRM"];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Backgrounds */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <GridPattern
          width={40}
          height={40}
          x={-1}
          y={-1}
          squares={GRID_SQUARES}
          mask="hero-right"
        />
        <div className="absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-coral-400/30 via-orange-300/20 to-rose-300/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pb-20 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Copy */}
          <div data-reveal>
            <a
              href="#product"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-semibold text-zinc-600 backdrop-blur transition-colors hover:border-coral-300"
            >
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-coral-500" />
              The first true lead-generation agent
            </a>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              The AI sales agent that{" "}
              <span className="bg-gradient-to-r from-coral-600 to-orange-500 bg-clip-text text-transparent">
                finds your next customer
              </span>
              .
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">
              ByteInnovation scans the market, scores every prospect, and books
              qualified meetings — and tells you, honestly, when a lead isn&apos;t
              worth your time. All the prospecting, none of the cold grind.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#cta"
                className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-coral-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-coral-500/25 transition-colors hover:bg-coral-700"
              >
                Start free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#product"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-zinc-50"
              >
                <Play className="h-4 w-4 text-coral-600" fill="currentColor" />
                See it work
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-500">
              {TRUST.map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-500" strokeWidth={2.5} />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Phone */}
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}
