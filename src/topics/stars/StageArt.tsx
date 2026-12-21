import { motion, useReducedMotion } from 'framer-motion'
import { useId } from 'react'

export type StageKind = 'nebula' | 'protostar' | 'star' | 'giant' | 'planetary-nebula' | 'white-dwarf' | 'supernova' | 'neutron-star' | 'black-hole'

/** Simple illustration of a stage in a star's life, drawn in a 200×200 box. */
export function StageArt({ kind, color = '#ffd27a', size = 1 }: { kind: StageKind; color?: string; size?: number }) {
  const id = useId()
  const reduce = useReducedMotion()
  const pulse = reduce ? {} : { animate: { scale: [1, 1.04, 1] }, transition: { duration: 3, repeat: Infinity } }

  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor={color} stopOpacity={0.8} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-body`} cx="40%" cy="38%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="60%" stopColor={color} />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
      </defs>

      {(kind === 'nebula' || kind === 'protostar') && (
        <g filter={`url(#${id}-blur)`} opacity={0.85}>
          <ellipse cx={80} cy={90} rx={60} ry={40} fill="#8b5cf6" />
          <ellipse cx={125} cy={110} rx={55} ry={35} fill="#ec4899" opacity={0.7} />
          <ellipse cx={100} cy={70} rx={40} ry={25} fill="#38bdf8" opacity={0.6} />
        </g>
      )}
      {kind === 'protostar' && (
        <motion.g style={{ originX: '100px', originY: '100px' }} {...pulse}>
          <circle cx={100} cy={100} r={40} fill={`url(#${id}-glow)`} />
          <circle cx={100} cy={100} r={14} fill="#ff9a3c" />
        </motion.g>
      )}
      {(kind === 'star' || kind === 'giant') && (
        <motion.g style={{ originX: '100px', originY: '100px' }} {...pulse}>
          <circle cx={100} cy={100} r={Math.min(95, 40 * size + 25)} fill={`url(#${id}-glow)`} />
          <circle cx={100} cy={100} r={Math.min(80, 30 * size)} fill={`url(#${id}-body)`} />
        </motion.g>
      )}
      {kind === 'planetary-nebula' && (
        <g>
          <circle cx={100} cy={100} r={60} fill="none" stroke="#2dd4bf" strokeWidth={18} opacity={0.5} filter={`url(#${id}-blur)`} />
          <circle cx={100} cy={100} r={45} fill="none" stroke="#f472b6" strokeWidth={10} opacity={0.5} filter={`url(#${id}-blur)`} />
          <circle cx={100} cy={100} r={5} fill="#fff" />
        </g>
      )}
      {kind === 'white-dwarf' && (
        <g>
          <circle cx={100} cy={100} r={18} fill={`url(#${id}-glow)`} />
          <circle cx={100} cy={100} r={7} fill="#eef4ff" />
        </g>
      )}
      {kind === 'supernova' && (
        <motion.g style={{ originX: '100px', originY: '100px' }} animate={reduce ? {} : { scale: [0.9, 1.08, 0.9] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <circle cx={100} cy={100} r={85} fill={`url(#${id}-glow)`} />
          <path
            d={Array.from({ length: 16 }, (_, i) => {
              const a = (i / 16) * Math.PI * 2
              const r = i % 2 ? 35 : 90
              return `${i ? 'L' : 'M'} ${100 + Math.cos(a) * r} ${100 + Math.sin(a) * r}`
            }).join(' ') + ' Z'}
            fill="#fff7cc"
            opacity={0.9}
          />
          <circle cx={100} cy={100} r={22} fill="#fff" />
        </motion.g>
      )}
      {kind === 'neutron-star' && (
        <motion.g style={{ originX: '100px', originY: '100px' }} animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
          <path d="M 100 100 L 85 0 L 115 0 Z M 100 100 L 85 200 L 115 200 Z" fill="#93c5fd" opacity={0.45} />
          <circle cx={100} cy={100} r={18} fill={`url(#${id}-glow)`} />
          <circle cx={100} cy={100} r={6} fill="#dbeafe" />
        </motion.g>
      )}
      {kind === 'black-hole' && (
        <g>
          <ellipse cx={100} cy={100} rx={85} ry={26} fill="none" stroke="#fb923c" strokeWidth={10} opacity={0.75} filter={`url(#${id}-blur)`} />
          <ellipse cx={100} cy={100} rx={75} ry={20} fill="none" stroke="#fde68a" strokeWidth={3} />
          <circle cx={100} cy={100} r={36} fill="#000" stroke="#fb923c" strokeOpacity={0.6} strokeWidth={2} />
          <path d="M 25 100 A 75 20 0 0 0 175 100" fill="none" stroke="#fde68a" strokeWidth={3} />
        </g>
      )}
    </svg>
  )
}
