/** Tooth sizes from the front of the mouth to the back. */
const HALF_ARCH = [
  { width: 100, height: 118 },
  { width: 80, height: 104 },
  { width: 86, height: 114 },
  { width: 82, height: 96 },
  { width: 84, height: 92 },
  { width: 108, height: 86 },
  { width: 106, height: 78 },
  { width: 92, height: 68 },
];

const UPPER_TEETH = [...HALF_ARCH].reverse().concat(HALF_ARCH);
const GAP = 4;
const TOTAL_WIDTH = UPPER_TEETH.reduce((sum, tooth) => sum + tooth.width, 0);

/** The upper row of teeth that forms the bottom edge of the hero. */
export function Teeth() {
  const teeth = UPPER_TEETH.map((tooth, index) => ({
    ...tooth,
    x: UPPER_TEETH.slice(0, index).reduce((sum, previous) => sum + previous.width, 0),
  }));

  return (
    <svg
      viewBox={`0 0 ${TOTAL_WIDTH} 130`}
      // "slice" crops the back teeth on narrow screens instead of shrinking them all.
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      className="block h-20 w-full bg-mint sm:h-28 lg:h-36"
    >
      {teeth.map((tooth) => (
        <rect
          key={tooth.x}
          x={tooth.x + GAP / 2}
          y={-40}
          width={tooth.width - GAP}
          height={tooth.height + 40}
          rx={30}
          className="fill-enamel"
        />
      ))}
    </svg>
  );
}
