import { Phone, Mail, MapPin, Linkedin } from "lucide-react";
import { SiteLogo } from "./site-logo";

const PRODUCT = [
  { href: "#features", label: "Features" },
  { href: "#product", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];
const COMPANY = [
  { href: "#", label: "About" },
  { href: "#", label: "Customers" },
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <SiteLogo />
            <p className="mt-4 max-w-xs text-sm text-white/60">
              The lead-generation platform that speaks fluent business — and
              isn&apos;t afraid to tell you when a prospect isn&apos;t qualified.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white/90">Product</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {PRODUCT.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors hover:text-coral-400">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white/90">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {COMPANY.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors hover:text-coral-400">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white/90">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li>
                <a href="tel:+17178790123" className="inline-flex items-center gap-2 transition-colors hover:text-coral-400">
                  <Phone className="h-4 w-4" /> +1 (717) 879-0123
                </a>
              </li>
              <li>
                <a href="mailto:admin@byteinnovation.tech" className="inline-flex items-center gap-2 transition-colors hover:text-coral-400">
                  <Mail className="h-4 w-4" /> admin@byteinnovation.tech
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-none" /> Eagle Pass, TX 78852
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
          <p>© 2026 ByteInnovation. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-coral-400">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
