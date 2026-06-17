import {
  SalesforceLogo,
  HubSpotLogo,
  SlackLogo,
  LinkedInLogo,
  GoogleLogo,
  NotionLogo,
} from "./brand-logos";

const LOGOS = [
  { name: "Salesforce", Logo: SalesforceLogo },
  { name: "HubSpot", Logo: HubSpotLogo },
  { name: "Slack", Logo: SlackLogo },
  { name: "LinkedIn", Logo: LinkedInLogo },
  { name: "Google", Logo: GoogleLogo },
  { name: "Notion", Logo: NotionLogo },
];

export function Integrations() {
  return (
    <section className="border-y border-zinc-100 bg-zinc-50/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-zinc-400">
          Pushes clean leads straight into your stack
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {LOGOS.map(({ name, Logo }) => (
            <span
              key={name}
              title={name}
              aria-label={name}
              className="opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
            >
              <Logo />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
