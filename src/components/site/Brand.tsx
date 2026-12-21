import { cn } from "@/lib/utils";

const LEAF = "M16 26C13.4 19.5 13.4 12.5 16 6c2.6 6.5 2.6 13.5 0 20Z";
const LEAF_SHORT = "M16 26C14 20.5 14 15 16 10c2 5 2 10.5 0 16Z";

/** The Well Palm mark: a small palm fan. Decorative; the wordmark carries the name. */
export function PalmMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-9", className)}>
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <g className="fill-mint">
        <path d={LEAF} />
        <path d={LEAF} transform="rotate(-34 16 26)" />
        <path d={LEAF} transform="rotate(34 16 26)" />
        <path d={LEAF_SHORT} transform="rotate(-66 16 26)" />
        <path d={LEAF_SHORT} transform="rotate(66 16 26)" />
      </g>
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <PalmMark />
      <span className="text-lg font-semibold tracking-tight">Well Palm</span>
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
