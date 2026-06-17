import {
  Search,
  TrendingUp,
  Send,
  RefreshCw,
  Bell,
  Globe,
  type LucideIcon,
} from "lucide-react";

const FEATURES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Search,
    title: "Visual Lead Discovery",
    body: "Upload a logo or a screenshot of your best client. We map that industry and find lookalike prospects — your competitor's market, considered mapped.",
  },
  {
    icon: TrendingUp,
    title: "Prospect Scoring",
    body: "Every lead gets a match score from funding, growth rate, and expansion signals — so you spend time only on the deals most likely to close.",
  },
  {
    icon: Send,
    title: "Automated Outreach",
    body: "End-to-end campaigns built from scratch. The agent researches, personalizes, and engages — you focus on closing.",
  },
  {
    icon: RefreshCw,
    title: "CRM Sync, for real",
    body: "No manual data entry. Two-way sync with Salesforce, HubSpot, and more — your actual CRM, not your wishful thinking.",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    body: "Tell us what matters and we track it obsessively — real-time alerts the moment a prospect shows buying intent.",
  },
  {
    icon: Globe,
    title: "24/7 Monitoring",
    body: "Continuous market scanning and opportunity alerts — working around the clock so you don't have to.",
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center" data-reveal>
        <p className="text-sm font-bold uppercase tracking-widest text-coral-600">
          Smart discovery
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          We handle the research.
          <br className="hidden sm:block" /> You get the qualified leads.
        </h2>
        <p className="mt-4 text-lg text-zinc-600">
          No more filtering thousands of contacts or opening seventeen tabs. Get
          straight to the prospects who actually convert.
        </p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <article
            key={title}
            data-reveal
            className="group rounded-3xl border border-zinc-200 bg-white p-7 transition-all hover:border-coral-300 hover:shadow-xl hover:shadow-coral-500/5"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-coral-50 text-coral-600 transition-colors group-hover:bg-coral-600 group-hover:text-white">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
