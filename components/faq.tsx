const QA = [
  {
    q: "Where does the lead data come from?",
    a: "We aggregate public web signals, company firmographics, funding and hiring data, and intent signals, then enrich and de-duplicate before scoring. You always see the source behind a score.",
  },
  {
    q: "How fast can I get my first leads?",
    a: "Under 60 seconds. Describe your ideal customer in plain English and the agent returns a scored shortlist immediately — no setup call required.",
  },
  {
    q: "Which CRMs do you integrate with?",
    a: "Salesforce and HubSpot today, with two-way sync. Slack and LinkedIn for notifications and enrichment, and more on the roadmap.",
  },
  {
    q: "Is there really a free plan?",
    a: "Yes. Start free with no credit card. Upgrade only when you're seeing qualified meetings land on your calendar.",
  },
  {
    q: "What makes this different from a contact database?",
    a: "A database hands you rows to sift through. ByteInnovation is an agent: it researches, scores, reaches out, and tells you honestly when a prospect isn't qualified.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h2 className="text-center text-3xl font-extrabold tracking-tight" data-reveal>
        Questions, answered
      </h2>
      <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200">
        {QA.map(({ q, a }) => (
          <details key={q} className="faq group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
              {q}
              <span className="faq-icon">+</span>
            </summary>
            <p className="mt-3 text-zinc-600">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
