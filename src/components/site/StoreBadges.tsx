import { Smartphone } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * App store badges. The app is not live yet, so these are not links and each one
 * is clearly marked "Coming soon".
 */
export function StoreBadges({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  const stores = ["App Store", "Google Play"];
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {stores.map((store) => (
        <li
          key={store}
          className={cn(
            "flex items-center gap-3 rounded-2xl border px-4 py-2.5",
            onDark
              ? "border-primary-foreground/25 bg-primary-foreground/5 text-primary-foreground"
              : "border-border bg-card text-foreground shadow-soft",
          )}
        >
          <Smartphone aria-hidden="true" className={cn("size-6", onDark ? "text-mint" : "text-primary")} />
          <span className="leading-tight">
            <span
              className={cn(
                "block text-[0.6875rem] font-semibold uppercase tracking-wider",
                onDark ? "text-mint" : "text-primary",
              )}
            >
              Coming soon
            </span>
            <span className="block text-base font-semibold">{store}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
