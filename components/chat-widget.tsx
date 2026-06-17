"use client";

import { useEffect, useRef, useState } from "react";
import { Box, MessageCircle, Send, X } from "lucide-react";

type Msg = { who: "agent" | "user"; text: string };

const QUICK = ["Find B2B leads", "See pricing", "Book a demo"];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { who: "agent", text: "Hey 👋 I'm the Byte Assistant. Want me to find qualified leads for your business?" },
    { who: "agent", text: "Tell me your ideal customer in plain English and I'll get started." },
  ]);
  const [draft, setDraft] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const reply = (text: string) => {
    const lc = text.toLowerCase();
    let answer =
      "Thanks! A specialist will follow up. Meanwhile, tell me your ideal customer and I'll find matching leads.";
    if (lc.includes("pric")) answer = "Plans start free, then $49 Starter and $149 Pro. Want me to open the pricing section?";
    else if (lc.includes("demo")) answer = "Love it — drop your work email in the form below the hero and we'll set up a demo.";
    else if (lc.includes("lead") || lc.includes("b2b"))
      answer = "Got it. Describe your ideal customer (industry, size, region) and I'll return a scored shortlist in seconds.";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => setMessages((m) => [...m, { who: "agent", text: answer }]), reduce ? 0 : 650);
  };

  const handle = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setMessages((m) => [...m, { who: "user", text: t }]);
    reply(t);
  };

  return (
    <div
      id="chat-widget"
      ref={widgetRef}
      className={`group fixed bottom-5 right-5 z-[60] flex flex-col items-end ${open ? "is-open" : ""}`}
    >
      {/* Panel */}
      <div className="chat-panel mb-3 w-[330px] max-w-[calc(100vw-2.5rem)] origin-bottom-right overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-900/15">
        <div className="flex items-center gap-3 bg-ink px-4 py-3.5 text-white">
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-coral-500 to-coral-700">
            <Box className="h-5 w-5" />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink bg-emerald-400" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold leading-tight">Byte Assistant</p>
            <p className="text-[11px] font-medium text-emerald-400">● Online · replies in seconds</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
            aria-label="Close chat"
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div ref={scrollRef} className="flex max-h-[300px] flex-col gap-2.5 overflow-y-auto px-4 py-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`bubble ${m.who === "agent" ? "bubble-agent" : "bubble-user"}`}
              style={{ opacity: 1, transform: "none" }}
            >
              {m.text}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {QUICK.map((q) => (
            <button
              key={q}
              className="quick-reply"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
                handle(q);
              }}
            >
              {q}
            </button>
          ))}
        </div>

        <form
          className="flex items-center gap-2 border-t border-zinc-100 p-3"
          onSubmit={(e) => {
            e.preventDefault();
            handle(draft);
            setDraft("");
          }}
        >
          <label htmlFor="chat-widget-input" className="sr-only">
            Message
          </label>
          <input
            id="chat-widget-input"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type a message…"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm focus:border-coral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-coral-500/30"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="grid h-10 w-10 flex-none cursor-pointer place-items-center rounded-xl bg-coral-600 text-white transition-colors hover:bg-coral-700"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Launcher */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-label="Open chat"
        aria-expanded={open}
        className="relative grid h-14 w-14 cursor-pointer place-items-center rounded-full bg-gradient-to-br from-coral-500 to-coral-700 text-white shadow-xl shadow-coral-500/40 transition-transform hover:scale-105"
      >
        <span className="chat-badge absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-[10px] font-bold">
          1
        </span>
        <span className="chat-ping" />
        <MessageCircle className="launcher-chat h-6 w-6 transition-all duration-200" />
        <X className="launcher-close absolute h-6 w-6 scale-0 opacity-0 transition-all duration-200" />
      </button>
    </div>
  );
}
