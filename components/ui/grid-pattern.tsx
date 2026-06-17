"use client";

import { useId } from "react";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type GridPatternMask = "center" | "hero-section" | "hero-right";

const GRID_PATTERN_MASK: Record<GridPatternMask, string> = {
  center:
    "[mask-image:radial-gradient(ellipse_72%_72%_at_50%_50%,black_0%,black_30%,transparent_76%)] [-webkit-mask-image:radial-gradient(ellipse_72%_72%_at_50%_50%,black_0%,black_30%,transparent_76%)]",
  "hero-section":
    "[mask-image:radial-gradient(ellipse_92%_100%_at_50%_36%,black_0%,black_45%,transparent_90%)] [-webkit-mask-image:radial-gradient(ellipse_92%_100%_at_50%_36%,black_0%,black_45%,transparent_90%)]",
  "hero-right":
    "[mask-image:radial-gradient(ellipse_50%_70%_at_70%_50%,black_0%,black_38%,transparent_82%)] [-webkit-mask-image:radial-gradient(ellipse_50%_70%_at_70%_50%,black_0%,black_38%,transparent_82%)]",
};

export interface GridPatternProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  squares?: Array<[x: number, y: number]>;
  strokeDasharray?: string;
  mask?: GridPatternMask;
}

function GridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = "0",
  squares,
  mask = "center",
  className,
  ...props
}: GridPatternProps) {
  const rawId = useId().replace(/:/g, "");
  const patternId = `grid-pattern-${rawId}`;

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full overflow-hidden [color:var(--grid-line)]",
        GRID_PATTERN_MASK[mask],
        className,
      )}
      {...props}
    >
      <div className="absolute left-1/2 top-1/2 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 -skew-y-12">
        <svg className="h-full w-full" fill="none">
          <defs>
            <pattern
              id={patternId}
              width={width}
              height={height}
              patternUnits="userSpaceOnUse"
              x={x}
              y={y}
            >
              <path
                d={`M.5 ${height}V.5H${width}`}
                fill="none"
                className="stroke-current"
                strokeWidth={0.75}
                strokeDasharray={strokeDasharray}
                vectorEffect="non-scaling-stroke"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            strokeWidth={0}
            fill={`url(#${patternId})`}
            className="stroke-none"
          />
          {squares ? (
            <svg x={x} y={y} className="overflow-visible">
              {squares.map(([sx, sy]) => (
                <rect
                  key={`${sx}-${sy}`}
                  strokeWidth={0}
                  width={width - 1}
                  height={height - 1}
                  x={sx * width + 1}
                  y={sy * height + 1}
                  className="fill-[color:var(--grid-cell-highlight)]"
                />
              ))}
            </svg>
          ) : null}
        </svg>
      </div>
    </div>
  );
}

export { GridPattern };
export default GridPattern;
