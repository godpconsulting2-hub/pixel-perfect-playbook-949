import { TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

export function EmergencyNote({ className }: { className?: string }) {
  return (
    <p
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-emergency/30 bg-emergency/5 px-4 py-3 text-sm font-medium text-emergency",
        className,
      )}
    >
      <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>
        Well Palm is not an emergency service. In an emergency go to the nearest hospital or call
        112.
      </span>
    </p>
  );
}
