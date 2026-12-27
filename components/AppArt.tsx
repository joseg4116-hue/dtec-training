/** The symbols from the app icons, drawn large. They move when their panel comes into focus (see globals.css). */
export default function AppArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 150" width="200" height="150" fill="none" aria-hidden="true" className={`app-art app-art-${id}`}>
      {id === "measure" ? <>
        <path className="art-line" pathLength={1} d="M34 34L162 12L186 126L14 112Z" stroke="#d4c304" strokeWidth="8" strokeLinejoin="round" />
        {[[34, 34], [162, 12], [186, 126], [14, 112]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" fill="var(--ink)" />)}
      </> : <g className="art-nut">
        <path d="M75 8L133 41.500V108.500L75 142L17 108.500V41.500Z" stroke="var(--ink)" strokeWidth="14" strokeLinejoin="round" />
        <circle cx="75" cy="75" r="22" stroke="var(--ink)" strokeWidth="12" />
      </g>}
    </svg>
  );
}
