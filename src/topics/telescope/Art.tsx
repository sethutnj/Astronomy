import { Cut, InkPlanet, Line } from '../../components/ink/Ink'
import { blob, CHALK, rough } from '../../components/ink/shape'

/* The telescopes on the history slide. Each is centred on (0, 0), about 400 wide and 320 tall. */

/** Two sliding tubes with a lens at each end. */
export const Spyglass = () => (
  <g transform="rotate(-20)">
    <Cut d="M-170 -20H-40V20H-170Z" fill="#a5794e" w={3.4} edge={5} />
    <Cut d="M-60 -32H150V32H-60Z" fill="#8b6a4b" w={3.4} edge={5} />
    <Cut d="M142 -40H176V40H142Z" fill="#d4aa5a" w={3.4} edge={5} />
    <Cut d="M-186 -26H-164V26H-186Z" fill="#d4aa5a" w={3.4} edge={5} />
    <Line d="M-40 -32V32M120 -32V32M-52 16H140M-160 10H-64" w={2.6} />
    <Cut d="M176 -34Q196 0 176 34Q168 0 176 -34Z" fill="#a9d3e6" w={3} />
  </g>
)

/** Jupiter with four small moons, above a long thin tube on a stand. */
export const Galileo = () => (
  <g>
    <InkPlanet id="jupiter" x={40} y={-120} r={48} />
    {[-116, -62, 108, 168].map((x) => <circle key={x} cx={40 + x} cy={-120 + x * 0.08} r={6} fill={CHALK} />)}
    <Line d="M0 72V160M0 160L-54 186M0 160L54 186" w={7} color="#6d4d34" />
    <g transform="translate(0 56) rotate(-18)">
      <Cut d="M-190 -13H170V13H-190Z" fill="#a5533c" w={3.2} edge={5} />
      <Cut d="M160 -20H196V20H160Z" fill="#d4aa5a" w={3.2} edge={5} /><Cut d="M-206 -17H-182V17H-206Z" fill="#d4aa5a" w={3.2} edge={5} />
      <Line d="M-120 -13V13M-30 -13V13M70 -13V13" w={2.6} />
    </g>
  </g>
)

/** A short fat tube on a wooden ball, as Newton's stood. */
export const Newton = () => (
  <g>
    <Cut d={rough([[-90, 150], [-80, 122], [80, 122], [90, 150]], true, 4)} fill="#8b6a4b" w={3.4} edge={5} />
    <Cut d={blob(0, 82, 52, 50, 4)} fill="#a5794e" w={3.4} edge={5} />
    <Line d="M-34 70Q0 86 38 66M-24 104Q4 114 30 100" w={2.4} color="#6d4d34" />
    <g transform="translate(0 -30) rotate(-32)">
      <Cut d="M72 -84H100V-50H72Z" fill="#d4aa5a" w={3.4} edge={5} />
      <Cut d="M-150 -52H20V52H-150Z" fill="#c8b48a" w={3.4} edge={5} /><Cut d="M10 -58H150V58H10Z" fill="#b9a071" w={3.4} edge={5} />
      <Line d="M-130 -52V52M130 -58V58M30 -58V58" w={2.8} />
      <Cut d="M150 -56Q166 0 150 56Q136 0 150 -56Z" fill="#26304f" w={3} />
    </g>
  </g>
)

/** The Hubble telescope: a silver tube with two solar panels and an open door. */
export const Hubble = () => (
  <g transform="rotate(-24)">
    {[-1, 1].map((s) => <g key={s}><Cut d={`M-80 ${s * 82}H70V${s * 158}H-80Z`} fill="#4b75b4" w={3} edge={5} /><Line d={`M-42 ${s * 82}V${s * 158}M-4 ${s * 82}V${s * 158}M34 ${s * 82}V${s * 158}M-80 ${s * 120}H70`} w={2} /></g>)}
    <Cut d="M-170 -62H-50V62H-170Z" fill="#aeb4bd" w={3.4} edge={5} />
    <Cut d="M-54 -50H150V50H-54Z" fill="#d5d9de" w={3.4} edge={5} />
    <Cut d="M150 -52L206 -108L214 -98L156 -40Z" fill="#aeb4bd" w={3} edge={4} />
    <Cut d="M150 -48Q166 0 150 48Q136 0 150 -48Z" fill="#26304f" w={3} />
    <Line d="M-130 -62V62M-90 -62V62M0 -50V50M90 -50V50" w={2.4} />
  </g>
)

const HEX = 34
const hex = (q: number, r: number) => {
  const [x, y] = [HEX * 1.5 * q, HEX * Math.sqrt(3) * (r + q / 2)]
  return `M${Array.from({ length: 6 }, (_, i) => `${(x + (HEX - 1.5) * Math.cos((i * Math.PI) / 3)).toFixed(1)} ${(y + (HEX - 1.5) * Math.sin((i * Math.PI) / 3)).toFixed(1)}`).join('L')}Z`
}
/** The eighteen six-sided mirrors round an empty middle. */
const MIRRORS = Array.from({ length: 5 }, (_, a) => a - 2).flatMap((q) => Array.from({ length: 5 }, (_, b) => b - 2).filter((r) => Math.abs(q + r) <= 2 && (q !== 0 || r !== 0)).map((r) => hex(q, r)))

/** The Webb telescope: gold mirrors above its sunshield. */
export const Webb = () => (
  <g>
    <Cut d="M-210 128L-90 98H90L210 128L90 166H-90Z" fill="#b9a8c9" w={3.4} edge={5} />
    <Line d="M-180 130L-84 108H84L180 130M-150 134L-80 118H80L150 134" w={2.4} />
    <g transform="translate(0 -36)">
      {MIRRORS.map((d) => <Cut key={d} d={d} fill="#d9ab48" w={3} bright />)}
      <Line d="M0 0L-118 96M0 0L118 96M0 0V-146" w={7} /><Line d="M0 0L-118 96M0 0L118 96M0 0V-146" w={2.6} color="#d5d9de" />
      <Cut d={blob(0, 0, 15, 15, 4)} fill="#7f838a" w={3} />
    </g>
  </g>
)
