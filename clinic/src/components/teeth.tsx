/** Tooth sizes from the front of the mouth to the back. */
const HALF_JAW = [
  { width: 100, height: 118 },
  { width: 80, height: 104 },
  { width: 86, height: 114 },
  { width: 82, height: 96 },
  { width: 84, height: 92 },
  { width: 108, height: 86 },
  { width: 106, height: 78 },
  { width: 92, height: 68 },
];

const JAW = [...HALF_JAW].reverse().concat(HALF_JAW);
const JAW_WIDTH = JAW.reduce((sum, tooth) => sum + tooth.width, 0);
const TEETH = JAW.map((tooth, index) => ({
  ...tooth,
  x: JAW.slice(0, index).reduce((sum, previous) => sum + previous.width, 0),
}));
const GAP = 4;

/** A row of teeth hanging down. Flip it with CSS for the lower jaw. */
export function Teeth({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${JAW_WIDTH} 135`}
      // "slice" crops the back teeth on narrow screens instead of shrinking them all.
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      className={`block h-20 w-full sm:h-28 lg:h-32 short:h-11 ${className ?? ""}`}
    >
      {TEETH.map((tooth) => (
        <rect
          key={tooth.x}
          x={tooth.x + GAP / 2}
          y={-40}
          width={tooth.width - GAP}
          height={tooth.height + 40}
          rx={32}
          className="fill-enamel transition-transform duration-300 ease-spring hover:translate-y-3"
        />
      ))}
    </svg>
  );
}
