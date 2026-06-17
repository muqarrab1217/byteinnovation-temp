"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Plan = {
  name: string;
  tagline: string;
  monthly: number | null;
  annual: number | null;
  custom?: string;
  cta: string;
  featured?: boolean;
  features: string[];
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    tagline: "For founders testing their first market.",
    monthly: 49,
    annual: 39,
    cta: "Start free",
    features: ["500 qualified leads / mo", "Prospect scoring", "1 CRM integration", "Email support"],
  },
  {
    name: "Professional",
    tagline: "For teams that live and die by pipeline.",
    monthly: 149,
    annual: 119,
    cta: "Start free",
    featured: true,
    features: [
      "5,000 qualified leads / mo",
      "Automated outreach campaigns",
      "Visual Lead Discovery",
      "Unlimited CRM integrations",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For orgs running revenue at scale.",
    monthly: null,
    annual: null,
    custom: "Custom",
    cta: "Contact sales",
    features: ["Unlimited leads", "Custom AI scoring models", "SSO, audit logs, SLA", "Dedicated success manager"],
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl text-center" data-reveal>
        <p className="text-sm font-bold uppercase tracking-widest text-coral-600">Pricing</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Simple plans that scale with your pipeline
        </h2>
        <p className="mt-4 text-lg text-zinc-600">Start free. Upgrade when the leads start closing.</p>

        <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-zinc-200 bg-white p-1 text-sm font-semibold">
          <button
            onClick={() => setAnnual(false)}
            className={cn("cursor-pointer rounded-full px-4 py-1.5 transition-colors", !annual ? "bg-ink text-white" : "text-zinc-600 hover:text-ink")}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={cn("cursor-pointer rounded-full px-4 py-1.5 transition-colors", annual ? "bg-ink text-white" : "text-zinc-600 hover:text-ink")}
          >
            Annual <span className="text-coral-600">−20%</span>
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-center">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            data-reveal
            className={cn(
              "rounded-3xl border bg-white p-8",
              plan.featured
                ? "relative border-2 border-coral-500 shadow-2xl shadow-coral-500/10 lg:scale-105"
                : "border-zinc-200",
            )}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-coral-600 px-3 py-1 text-xs font-bold text-white">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-bold">{plan.name}</h3>
            <p className="mt-1 text-sm text-zinc-500">{plan.tagline}</p>

            <p className="mt-6">
              {plan.custom ? (
                <span className="text-4xl font-extrabold tracking-tight">{plan.custom}</span>
              ) : (
                <>
                  <span className="text-4xl font-extrabold tracking-tight">
                    ${annual ? plan.annual : plan.monthly}
                  </span>
                  <span className="text-zinc-500">/mo</span>
                </>
              )}
            </p>

            <a
              href="#cta"
              className={cn(
                "mt-6 block cursor-pointer rounded-xl px-5 py-3 text-center text-sm font-semibold transition-colors",
                plan.featured
                  ? "bg-coral-600 text-white shadow-lg shadow-coral-500/25 hover:bg-coral-700"
                  : "border border-zinc-300 hover:bg-zinc-50",
              )}
            >
              {plan.cta}
            </a>

            <ul className="mt-7 space-y-3 text-sm text-zinc-600">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-coral-600" strokeWidth={3} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
