import { cn } from "@/lib/utils";

/** The Well Palm mark: a heart with a medical cross, held in an open hand. Decorative; the wordmark carries the name. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/logo-mark.svg"
      alt=""
      aria-hidden="true"
      width={990}
      height={680}
      className={cn("h-10 w-auto shrink-0", className)}
    />
  );
}

export function Wordmark({ className, tagline }: { className?: string; tagline?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-semibold tracking-tight">Well Palm</span>
        {tagline ? (
          <span className="text-xs font-medium text-muted-foreground">{tagline}</span>
        ) : null}
      </span>
    </span>
  );
}

/** A large, faint palm frond used as a background motif. */
export function PalmFrond({ className }: { className?: string }) {
  const leaflets = Array.from({ length: 15 }, (_, i) => {
    const t = (i + 1) / 16;
    // Point along a gently curved stem from bottom-left to top-right.
    const x = 20 + 300 * t;
    const y = 380 - 330 * t - 60 * Math.sin(Math.PI * t);
    const length = 150 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.12));
    const stemAngle = -52 - 20 * (1 - t);
    return { x, y, length, stemAngle, key: i };
  });
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={cn("pointer-events-none", className)}>
      <path
        d="M20 380 C 90 250, 200 120, 330 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {leaflets.flatMap(({ x, y, length, stemAngle, key }) =>
        [-1, 1].map((side) => (
          <path
            key={`${key}-${side}`}
            d={`M0 0 C ${length * 0.3} ${-length * 0.09}, ${length * 0.7} ${-length * 0.09}, ${length} 0 C ${length * 0.7} ${length * 0.09}, ${length * 0.3} ${length * 0.09}, 0 0Z`}
            fill="currentColor"
            transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(stemAngle + side * 58).toFixed(1)})`}
          />
        )),
      )}
    </svg>
  );
}
