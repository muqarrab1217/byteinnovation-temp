import { TestimonialsColumn } from "@/components/ui/testimonials-column";
import {
  testimonials,
  testimonialsCopy,
  splitTestimonialsIntoColumns,
} from "@/lib/testimonials-data";

export function Testimonials() {
  const [firstColumn, secondColumn, thirdColumn] =
    splitTestimonialsIntoColumns(testimonials);
  const { eyebrow, titleLead, titleAccent, subtitle } = testimonialsCopy;

  return (
    <section id="testimonials" className="relative my-10 py-6 md:my-14">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-1 text-center"
        >
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            {eyebrow}
          </div>

          <h2 className="mt-4 flex max-w-full flex-nowrap items-baseline justify-center gap-x-1.5 whitespace-nowrap text-[clamp(1.125rem,3.2vw,2.125rem)] font-extrabold leading-none tracking-tighter text-ink sm:gap-x-2">
            <span>{titleLead}</span>
            <span className="tracking-[-0.03em]">
              <span className="rounded-lg bg-coral-100 px-2 py-0.5 text-coral-700">
                {titleAccent}
              </span>
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-pretty text-sm text-zinc-600">{subtitle}</p>
        </div>

        <div
          className="mx-auto mt-7 flex max-h-[600px] justify-center gap-5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] md:mt-8"
          aria-label="Scrolling testimonials"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            duration={19}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:block"
            duration={17}
          />
        </div>
      </div>
    </section>
  );
}
