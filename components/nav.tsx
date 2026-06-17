"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SiteLogo } from "./site-logo";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#product", label: "Product" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            "mt-3 flex items-center justify-between rounded-2xl border bg-white/95 px-4 py-3 backdrop-blur-md transition-all duration-300",
            scrolled
              ? "border-zinc-200 shadow-lg shadow-zinc-900/5"
              : "border-zinc-200/70",
          )}
        >
          <a href="#" className="group" aria-label="ByteInnovation home">
            <SiteLogo className="transition-transform group-hover:scale-[1.02]" />
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 text-sm font-medium text-zinc-600 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 transition-colors hover:bg-zinc-100 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href="#"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:text-ink"
            >
              Sign in
            </a>
            <a
              href="#cta"
              className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800"
            >
              Book a demo
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg transition-colors hover:bg-zinc-100 md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="mt-2 rounded-2xl border border-zinc-200 bg-white p-3 shadow-lg md:hidden">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 font-medium transition-colors hover:bg-zinc-100"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-3">
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-zinc-200 px-4 py-2.5 text-center text-sm font-semibold transition-colors hover:bg-zinc-50"
              >
                Sign in
              </a>
              <a
                href="#cta"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                Book a demo
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
