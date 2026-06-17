"use client";

import { useEffect, useRef, useState } from "react";
import { Battery, Signal, Wifi, Box } from "lucide-react";

type Step =
  | { type: "agent" | "user"; text: string }
  | { type: "card"; name: string; meta: string; score: string }
  | { type: "chip"; text: string };

const SCRIPT: Step[] = [
  { type: "agent", text: "Hi 👋 What kind of leads can I find for you today?" },
  { type: "user", text: "B2B SaaS companies expanding internationally" },
  { type: "agent", text: "On it — scanning funding, hiring & expansion signals…" },
  { type: "card", name: "TechFlow Inc.", meta: "Series B · SaaS · hiring 12 sales roles", score: "95% match" },
  { type: "card", name: "DataSync Solutions", meta: "Series A · 3 offices opened in Q1", score: "89% match" },
  { type: "agent", text: "Found 47 matches. Skipped 11 — too early-stage to convert. Start outreach?" },
  { type: "chip", text: "Yes, draft outreach →" },
];

export function PhoneMockup() {
  const [visible, setVisible] = useState<Step[]>([]);
  const streamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(SCRIPT);
      return;
    }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (i >= SCRIPT.length) {
        timer = setTimeout(() => {
          setVisible([]);
          i = 0;
          timer = setTimeout(tick, 600);
        }, 4200);
        return;
      }
      // Capture the step BEFORE incrementing — the updater runs async, so
      // referencing `i` inside it would read the already-incremented value
      // (pushing undefined on the last step and crashing the render).
      const step = SCRIPT[i];
      setVisible((prev) => [...prev, step]);
      i += 1;
      timer = setTimeout(tick, 1100);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.scrollTop = streamRef.current.scrollHeight;
    }
  }, [visible]);

  return (
    <div className="relative flex justify-center lg:justify-end" data-reveal>
      {/* Floating stat cards */}
      <div className="absolute -left-2 top-10 z-20 hidden animate-float-slow sm:block">
        <div className="rounded-2xl border border-zinc-200 bg-white/90 px-4 py-3 shadow-xl backdrop-blur">
          <p className="text-xs font-medium text-zinc-500">Qualified this week</p>
          <p className="text-2xl font-extrabold text-ink">1,247</p>
          <p className="text-xs font-semibold text-emerald-600">▲ 32% vs last week</p>
        </div>
      </div>
      <div className="absolute -right-1 bottom-12 z-20 hidden animate-float sm:block">
        <div className="rounded-2xl border border-zinc-200 bg-white/90 px-4 py-3 shadow-xl backdrop-blur">
          <p className="text-xs font-medium text-zinc-500">Match score</p>
          <p className="text-2xl font-extrabold text-coral-600">95%</p>
          <p className="text-xs text-zinc-500">TechFlow Inc.</p>
        </div>
      </div>

      {/* Phone */}
      <div className="phone-frame relative w-[300px] sm:w-[330px]">
        <div className="phone-notch" />
        <div className="phone-screen">
          {/* status bar */}
          <div className="flex items-center justify-between px-5 pt-3 text-[11px] font-semibold text-ink">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <Signal className="h-3.5 w-3.5" />
              <Wifi className="h-3.5 w-3.5" />
              <Battery className="h-4 w-4" />
            </span>
          </div>
          {/* app header */}
          <div className="flex items-center gap-2 border-b border-zinc-100 px-5 py-3">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-coral-500 to-coral-700 text-white">
              <Box className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight">Lead Discovery</p>
              <p className="text-[10px] font-medium text-emerald-600">● Agent online</p>
            </div>
          </div>
          {/* chat */}
          <div
            ref={streamRef}
            className="flex h-[420px] flex-col gap-2.5 overflow-hidden px-4 py-4"
          >
            {visible.map((step, idx) => {
              if (step.type === "agent" || step.type === "user") {
                return (
                  <div
                    key={idx}
                    className={`bubble ${step.type === "agent" ? "bubble-agent" : "bubble-user"}`}
                  >
                    {step.text}
                  </div>
                );
              }
              if (step.type === "card") {
                return (
                  <div key={idx} className="bubble-card">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold">{step.name}</span>
                      <span className="rounded-full bg-coral-50 px-2 py-0.5 text-[11px] font-bold text-coral-600">
                        {step.score}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-500">{step.meta}</p>
                  </div>
                );
              }
              return (
                <div key={idx} className="chip">
                  {step.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
