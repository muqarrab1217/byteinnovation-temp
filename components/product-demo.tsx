"use client";

import { useState, type ReactNode } from "react";
import { Search, Check } from "lucide-react";

type TabKey = "discover" | "score" | "outreach" | "sync";

const TABS: { key: TabKey; title: string; desc: string; url: string }[] = [
  { key: "discover", title: "Discover", desc: "Find companies that match your ICP in plain English.", url: "app.byteinnovation.tech/discover" },
  { key: "score", title: "Score", desc: "Rank every prospect by real buying signals.", url: "app.byteinnovation.tech/scoring" },
  { key: "outreach", title: "Outreach", desc: "Auto-personalized sequences that book meetings.", url: "app.byteinnovation.tech/campaigns" },
  { key: "sync", title: "Sync", desc: "Clean records flow into your CRM, two ways.", url: "app.byteinnovation.tech/integrations" },
];

function Row({ name, meta, score }: { name: string; meta: string; score: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 transition hover:border-coral-300">
      <div>
        <p className="text-sm font-bold">{name}</p>
        <p className="text-xs text-zinc-500">{meta}</p>
      </div>
      <span className="rounded-full bg-coral-50 px-2.5 py-1 text-xs font-bold text-coral-600">{score}</span>
    </div>
  );
}

function Bar({ label, pct }: { label: string; pct: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="text-zinc-600">{label}</span>
        <span className="font-bold">{pct}%</span>
      </div>
      <div className="mt-1.5 h-2 rounded-full bg-zinc-100">
        <div className="h-2 rounded-full bg-gradient-to-r from-coral-500 to-orange-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Stat({ big, label }: { big: string; label: string }) {
  return (
    <div className="rounded-xl border border-zinc-200 p-4 text-center">
      <p className="text-2xl font-extrabold">{big}</p>
      <p className="text-xs text-zinc-500">{label}</p>
    </div>
  );
}

function SyncCard({ name, meta }: { name: string; meta: string }) {
  return (
    <div className="rounded-xl border border-zinc-200 p-4">
      <p className="text-sm font-bold">{name}</p>
      <p className="mt-1 text-xs text-emerald-600">● {meta}</p>
    </div>
  );
}

const VIEWS: Record<TabKey, ReactNode> = {
  discover: (
    <>
      <div className="mb-4 flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-500">
        <Search className="h-4 w-4 text-coral-600" />
        &quot;Find me fintech startups in Europe that raised in the last 6 months&quot;
      </div>
      <div className="space-y-2.5">
        <Row name="NordPay" meta="Stockholm · Series A · €18M raised" score="96%" />
        <Row name="Lendwise" meta="Berlin · Seed · hiring sales" score="91%" />
        <Row name="Cobalt Finance" meta="London · Series B · expanding" score="88%" />
        <Row name="Paytrail Next" meta="Helsinki · Series A · €9M raised" score="84%" />
      </div>
    </>
  ),
  score: (
    <>
      <p className="mb-4 text-sm font-semibold text-zinc-500">Why NordPay scores 96%</p>
      <div className="space-y-4">
        <Bar label="Funding momentum" pct={95} />
        <Bar label="Hiring velocity" pct={88} />
        <Bar label="Tech-stack fit" pct={92} />
        <Bar label="Expansion signals" pct={99} />
      </div>
      <div className="mt-5 rounded-xl bg-coral-50 px-4 py-3 text-sm text-coral-700">
        <span className="font-bold">Recommended:</span> reach out this week — buying window is open.
      </div>
    </>
  ),
  outreach: (
    <>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold">Campaign · &quot;EU fintech Q3&quot;</p>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-600">Live</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Stat big="312" label="Sent" />
        <Stat big="41%" label="Opened" />
        <Stat big="18" label="Meetings" />
      </div>
      <div className="mt-4 rounded-xl border border-zinc-200 p-4 text-sm">
        <p className="font-semibold text-zinc-700">Step 1 · Personalized intro</p>
        <p className="mt-1 text-zinc-500">
          &quot;Saw NordPay just expanded to 3 new markets — congrats. Most teams hit a prospecting wall right about now…&quot;
        </p>
      </div>
    </>
  ),
  sync: (
    <>
      <p className="mb-4 text-sm font-semibold text-zinc-500">Connected · two-way sync active</p>
      <div className="grid grid-cols-2 gap-3">
        <SyncCard name="Salesforce" meta="Last sync · 2 min ago" />
        <SyncCard name="HubSpot" meta="Last sync · 2 min ago" />
        <SyncCard name="Slack" meta="Alerts on" />
        <SyncCard name="Gmail" meta="Sequences on" />
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-zinc-50 px-4 py-3 text-sm text-zinc-600">
        <Check className="h-4 w-4 text-emerald-500" strokeWidth={2.5} />
        47 leads written to Salesforce automatically — zero manual entry.
      </div>
    </>
  ),
};

export function ProductDemo() {
  const [active, setActive] = useState<TabKey>("discover");
  const url = TABS.find((t) => t.key === active)!.url;

  return (
    <section id="product" className="relative overflow-hidden bg-ink py-16 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-coral-600/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="text-sm font-bold uppercase tracking-widest text-coral-400">
            One platform, zero complexity
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Everything you need. Nothing you don&apos;t.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[320px_1fr] lg:items-start">
          {/* tabs */}
          <div className="flex gap-2 overflow-x-auto lg:flex-col" role="tablist" aria-label="Product capabilities">
            {TABS.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={active === t.key}
                onClick={() => setActive(t.key)}
                className={`demo-tab ${active === t.key ? "is-active" : ""}`}
              >
                <span className="block text-[0.95rem] font-bold text-white">{t.title}</span>
                <span className={`mt-0.5 block text-xs ${active === t.key ? "text-white/75" : "text-white/55"}`}>
                  {t.desc}
                </span>
              </button>
            ))}
          </div>

          {/* dashboard mockup */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-2 shadow-2xl backdrop-blur" data-reveal>
            <div className="overflow-hidden rounded-2xl bg-white text-ink">
              <div className="flex items-center gap-2 border-b border-zinc-100 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-zinc-200" />
                <span className="h-3 w-3 rounded-full bg-zinc-200" />
                <span className="h-3 w-3 rounded-full bg-zinc-200" />
                <span className="ml-3 rounded-md bg-zinc-100 px-3 py-1 font-mono text-xs font-medium text-zinc-500">
                  {url}
                </span>
              </div>
              <div key={active} className="min-h-[360px] animate-dash-in p-5 sm:p-7">
                {VIEWS[active]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
