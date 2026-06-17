# ByteInnovation — Next.js redesign

A componentized **Next.js 14 (App Router) + TypeScript + Tailwind CSS** rebuild of the
ByteInnovation lead-gen SaaS site. Improved structure, real `GridPattern` component from
21st.dev, lucide-react icons, and `next/font`.

## Run it

```bash
cd byteinnovation-next
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build && npm start
```

## Structure

```
byteinnovation-next/
├── app/
│   ├── layout.tsx          # fonts (Plus Jakarta + JetBrains Mono), metadata
│   ├── page.tsx            # composes all sections
│   └── globals.css         # Tailwind + custom layer (phone, bubbles, widget, reveal)
├── components/
│   ├── ui/
│   │   └── grid-pattern.tsx   # 21st.dev component (used in hero)
│   ├── announcement-bar.tsx
│   ├── nav.tsx                # client — sticky shadow + mobile menu
│   ├── hero.tsx               # GridPattern + gradient mesh + PhoneMockup
│   ├── phone-mockup.tsx       # client — looping AI chat animation
│   ├── integrations.tsx       # real brand logos
│   ├── brand-logos.tsx
│   ├── stats.tsx              # count-up metrics
│   ├── features.tsx
│   ├── product-demo.tsx       # client — tabbed dashboard
│   ├── pricing.tsx            # client — monthly/annual toggle
│   ├── testimonial.tsx
│   ├── faq.tsx
│   ├── cta.tsx                # client — email capture
│   ├── footer.tsx             # real contact info
│   ├── chat-widget.tsx        # client — hover-to-open chat
│   ├── scroll-animations.tsx  # client — reveal + count-up observers
│   └── site-logo.tsx
├── lib/utils.ts               # cn() — clsx + tailwind-merge
└── tailwind.config.ts         # ink + coral palette, keyframes
```

## What improved vs. the static HTML version

- **Proper component architecture** — each section is its own typed component; data lives in
  arrays (features, plans, stats, FAQ) instead of duplicated markup.
- **Server/Client split** — only interactive pieces (`nav`, `phone-mockup`, `product-demo`,
  `pricing`, `cta`, `chat-widget`, `scroll-animations`) are `"use client"`; everything else is a
  server component for less JS shipped.
- **lucide-react icons** replace dozens of hand-inlined SVGs.
- **`next/font`** self-hosts Plus Jakarta Sans + JetBrains Mono (no layout-shift, no external
  request).
- **Tailwind build** (not CDN) — purged, production-ready, with the design tokens in config.
- **GridPattern** used as the real 21st.dev React component in the hero, with a radial mask.

> Honesty note: testimonials are labeled **"sample"** and stats are illustrative — swap in real
> numbers/logos before going live.
# byteinnovation-temp
