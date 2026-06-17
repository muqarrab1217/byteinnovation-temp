import { Box } from "lucide-react";
import { cn } from "@/lib/utils";

export function SiteLogo({
  className,
  wordmark = true,
}: {
  className?: string;
  wordmark?: boolean;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-coral-500 to-coral-700 text-white shadow-sm shadow-coral-500/30">
        <Box className="h-5 w-5" strokeWidth={2} />
      </span>
      {wordmark && (
        <span className="text-lg font-extrabold tracking-tight">
          Byte<span className="text-coral-600">Innovation</span>
        </span>
      )}
    </span>
  );
}
