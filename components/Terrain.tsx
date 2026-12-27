import { CONTOURS, RUNOFF } from "@/lib/terrain";

/** Living version of the contour background: the lines draw in, then runoff flows downhill. */
export default function Terrain() {
  return (
    <div aria-hidden="true" className="terrain">
      <svg viewBox="0 0 1200 520" preserveAspectRatio="xMaxYMid slice" fill="none">
        {CONTOURS.map((d, i) => (
          <path key={i} d={d} pathLength={1} className={`contour ${i % 5 === 2 ? "contour-index" : ""}`} style={{ "--i": i } as React.CSSProperties} />
        ))}
        {RUNOFF.map((d, i) => <path key={i} d={d} pathLength={1} className="runoff" style={{ "--i": i } as React.CSSProperties} />)}
      </svg>
    </div>
  );
}
