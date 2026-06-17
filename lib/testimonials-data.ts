/** Sample B2B testimonials for the scrolling testimonials wall (replicated from AIDE design). */
export type Testimonial = {
  text: string;
  name: string;
  role: string;
  initials: string;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    text: "We replaced three prospecting tools and a part-time SDR. ByteInnovation just hands us the meetings that matter — and skips the ones that don't.",
    name: "Dana Whitfield",
    role: "Head of Growth · B2B SaaS",
    initials: "DW",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    text: "Described our ICP in one sentence and had a scored shortlist before my coffee was cold. The match scores are scary accurate.",
    name: "Marcus Lee",
    role: "Founder · DevTools startup",
    initials: "ML",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    text: "What sold me was the honesty — it flags the prospects that aren't worth chasing. My reps stopped wasting cycles on dead accounts.",
    name: "Priya Nair",
    role: "VP Sales · Fintech",
    initials: "PN",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    text: "Two-way HubSpot sync actually works. No more copy-pasting leads at 6pm — they land enriched and deduped automatically.",
    name: "Tom Becker",
    role: "RevOps Lead · Logistics SaaS",
    initials: "TB",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    text: "We run a lean agency. ByteInnovation is basically an extra SDR that never sleeps and never asks for a raise.",
    name: "Sofia Marenco",
    role: "Owner · Demand-gen agency",
    initials: "SM",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    text: "The visual discovery is wild — uploaded a logo of our best client and it surfaced 40 lookalikes in the same vertical.",
    name: "Akeem Johnson",
    role: "Growth Marketer · Cybersecurity",
    initials: "AJ",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    text: "Outreach campaigns write themselves with real context from funding and hiring signals. Reply rates jumped within the first week.",
    name: "Elena Rossi",
    role: "SDR Manager · MarTech",
    initials: "ER",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    text: "From signup to first qualified lead was under a minute. I've onboarded 'enterprise' tools that took a quarter to do less.",
    name: "Chris Tanaka",
    role: "Co-founder · Vertical SaaS",
    initials: "CT",
    image: "https://randomuser.me/api/portraits/men/19.jpg",
  },
  {
    text: "Real-time intent alerts mean we reach out exactly when a company starts expanding. Timing is everything and this nails it.",
    name: "Hannah Ford",
    role: "Account Executive · HR Tech",
    initials: "HF",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
  },
];

export const testimonialsCopy = {
  eyebrow: "Testimonials",
  titleLead: "Why teams trust",
  titleAccent: "ByteInnovation",
  subtitle:
    "Sample stories about finding, scoring, and booking the prospects that actually convert.",
};

/** Split testimonials into three balanced columns for the scrolling grid. */
export function splitTestimonialsIntoColumns(list: Testimonial[]) {
  const size = Math.ceil(list.length / 3);
  return [
    list.slice(0, size),
    list.slice(size, size * 2),
    list.slice(size * 2),
  ] as const;
}
