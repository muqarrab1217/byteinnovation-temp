"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type ColumnTestimonial = {
  text: string;
  name: string;
  role: string;
  initials: string;
  image: string;
};

type TestimonialsColumnProps = {
  className?: string;
  testimonials: ColumnTestimonial[];
  duration?: number;
};

/** Real portrait with graceful fallback to initials if the image fails to load. */
function Avatar({ src, initials, name }: { src: string; initials: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="grid h-9 w-9 flex-none place-items-center rounded-full bg-gradient-to-br from-coral-500 to-coral-700 text-xs font-bold text-white"
        aria-hidden
      >
        {initials}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={`Portrait of ${name}`}
      width={36}
      height={36}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-9 w-9 flex-none rounded-full object-cover ring-2 ring-coral-100"
    />
  );
}

function Cards({
  items,
  keyPrefix = "",
}: {
  items: ColumnTestimonial[];
  keyPrefix?: string;
}) {
  return (
    <>
      {items.map((t) => (
        <div
          key={`${keyPrefix}${t.name}`}
          className="w-full max-w-[15rem] rounded-2xl border border-zinc-200 bg-white p-5 shadow-md shadow-coral-500/10"
        >
          <p className="text-[13px] leading-relaxed text-ink">&ldquo;{t.text}&rdquo;</p>
          <div className="mt-4 flex items-center gap-2.5">
            <Avatar src={t.image} initials={t.initials} name={t.name} />
            <div className="flex min-w-0 flex-col">
              <div className="truncate text-sm font-medium leading-4 tracking-tight text-ink">
                {t.name}
              </div>
              <div className="truncate text-xs leading-4 tracking-tight text-zinc-500">
                {t.role}
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export function TestimonialsColumn({
  className,
  testimonials: items,
  duration = 10,
}: TestimonialsColumnProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className={cn("flex flex-col gap-5", className)}>
        <Cards items={items} />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-5 bg-white pb-5"
      >
        {[0, 1].map((dup) => (
          <React.Fragment key={dup}>
            <Cards items={items} keyPrefix={`${dup}-`} />
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}
