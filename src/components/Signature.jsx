import { LETTERS, WIDTH, HEIGHT } from "./signaturePaths";

/** The name as a signature. `weight` thickens the hairlines, in signature units. */
const Signature = ({ className = "", weight = 15 }) => (
  <svg
    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    className={className}
    fill="currentColor"
    stroke="currentColor"
    strokeWidth={weight}
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {LETTERS.map((d, i) => (
      <path key={i} d={d} />
    ))}
  </svg>
);

export default Signature;
