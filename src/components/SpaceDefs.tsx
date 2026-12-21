/** Shared SVG gradients. Render once inside an <svg> that uses them. */
export function SpaceDefs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-sun`}>
        <stop offset="0%" stopColor="#fff6d5" />
        <stop offset="55%" stopColor="#ffc04d" />
        <stop offset="100%" stopColor="#ff8a1f" />
      </radialGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0%" stopColor="rgba(255,190,80,0.55)" />
        <stop offset="100%" stopColor="rgba(255,190,80,0)" />
      </radialGradient>
      <linearGradient id={`${id}-rays`} x1="0" x2="1">
        <stop offset="0%" stopColor="rgba(255,210,120,0.35)" />
        <stop offset="100%" stopColor="rgba(255,210,120,0)" />
      </linearGradient>
    </defs>
  )
}

/** Parallel sunlight arrows coming from the left edge. */
export function SunRays({ x1, x2, ys }: { x1: number; x2: number; ys: number[] }) {
  return (
    <g stroke="rgba(255,200,100,0.45)" strokeWidth={2} strokeDasharray="6 8">
      {ys.map((y) => (
        <g key={y}>
          <line x1={x1} y1={y} x2={x2} y2={y} />
          <path d={`M ${x2 - 8} ${y - 5} L ${x2} ${y} L ${x2 - 8} ${y + 5}`} fill="none" strokeDasharray="none" />
        </g>
      ))}
    </g>
  )
}
