import { Cut, InkMeteor, InkMoon, InkPalm, InkPlanet, InkStar, InkStone, InkSun, Line } from './Ink'
import { blob, CHALK, EDGE, INK, rough } from './shape'

/* Small drawings for the Tamil Astronomy pages. Each stands on (0, 0) and is about 200 wide and 200 tall, except the temple. */

/** Half the tower's width at a height from 0 (ground) to 1 (under the roof). */
const side = (t: number) => (1 - t) ** 3 * 92 + 3 * (1 - t) ** 2 * t * 80 + 3 * (1 - t) * t * t * 60 + t ** 3 * 54
/** Quick ink marks standing for the tower's crowded statues. */
const STATUES = ['M-9 12Q-12 0 -5 -8Q0 -14 3 -7Q-1 -1 5 3Q11 6 7 13', 'M-10 10Q-9 -8 -3 -9Q2 -8 0 4Q4 -12 9 -8Q12 -4 8 11', 'M-8 -9Q0 -13 1 -4Q-9 2 -6 11M3 12Q1 1 9 -3Q12 -7 6 -11', 'M-11 6Q-6 -10 -2 -3Q0 4 -5 12M4 11Q3 -3 10 -9M1 -11q3 -3 5 1']
/** Doors from the ground up: base, height and width. */
const DOORS = [[-20, 62, 46], [-108, 50, 37], [-182, 42, 31], [-246, 35, 26], [-300, 29, 21]] as const

const Cloud = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k} 1)`}>
    <path d="M-46 16Q-60 2 -42 -8Q-38 -30 -14 -24Q2 -42 20 -24Q44 -26 42 -6Q60 4 42 18Q20 28 0 20Q-24 30 -46 16Z" fill="#b2c9d0" />
    <path d="M-44 8Q-54 -2 -40 -11Q-34 -31 -13 -25Q3 -42 20 -25Q42 -26 41 -8Q54 0 40 9Q18 16 0 10Q-24 18 -44 8Z" fill={EDGE} />
  </g>
)

/** A temple gateway tower, about 190 wide and 415 tall: plain stone, horned roof, a door on every storey. */
export function Temple({ clouds = false }: { clouds?: boolean }) {
  const body = 'M-92 -8C-80 -122 -60 -244 -54 -352H54C60 -244 80 -122 92 -8Z'
  const roof = 'M-57 -350V-366C-74 -372 -80 -392 -66 -412C-68 -396 -60 -388 -48 -388Q-39 -389 -32 -407Q-25 -389 -16 -389Q-7 -390 0 -411Q7 -390 16 -389Q25 -389 32 -407Q39 -389 48 -388C60 -388 68 -396 66 -412C80 -392 74 -372 57 -366V-350Z'
  const plinth = rough([[-102, 0], [-98, -14], [98, -14], [102, 0]], true, 2)
  return (
    <g>
      {clouds && <><Cloud x={-76} y={-268} /><Cloud x={104} y={-250} k={-1} /><Birds x={98} y={-296} /></>}
      <path d={body + roof + plinth} fill={EDGE} stroke={EDGE} strokeWidth={14} strokeLinejoin="round" />
      <Cut d={body} fill="#b3b5b8" w={3.4} />
      <path d="M54 -350C60 -244 80 -122 90 -10H64C58 -122 42 -244 38 -350Z" fill="#9b9da1" />
      {DOORS.map(([y, h, w], i) => {
        const rim = side(-(y - h / 2) / 352)
        const k = 1.25 - i * 0.13
        // Statues fill the wall between the door and the edge.
        const xs = i < 2 ? [0.32, 0.74] : [0.52]
        return (
          <g key={y}>
            {i > 0 && <Line d={`M${-side(-(y + 7) / 352) + 4} ${y + 7}Q0 ${y + 10} ${side(-(y + 7) / 352) - 4} ${y + 6}`} w={1.8} color="#7d7f84" />}
            <Cut d={rough([[-w / 2, y], [-w / 2 + 4, y - h], [w / 2 - 4, y - h], [w / 2, y]], true, i + 5, 1.4)} fill="#7f838a" w={3} />
            {xs.flatMap((f, j) => [-1, 1].map((m) => (
              <g key={`${j}${m}`} transform={`translate(${m * (w / 2 + (rim - w / 2) * f)} ${y - h * 0.48}) scale(${m * k} ${k})`}>
                <Line d={STATUES[(i + j * 2 + (m > 0 ? 1 : 0)) % 4]} w={2.3} />
              </g>
            )))}
          </g>
        )
      })}
      <Cut d={roof} fill="#a7a9ad" w={3.4} />
      <Line d="M-56 -365Q0 -361 56 -365" w={2.2} />
      <Cut d={plinth} fill="#9b9da1" w={3.2} />
    </g>
  )
}

/** Someone in a dhoti looking up and pointing at the sky. */
export function Watcher({ shirt = '#c65c3d' }: { shirt?: string }) {
  return (
    <g>
      <path d="M-15 0L-12 -52L-15 -92H15L13 -52L16 0ZM-12 -86L-40 -118" fill={EDGE} stroke={EDGE} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
      <circle cy={-108} r={17} fill={EDGE} />
      <Cut d="M-9 -4l-7 5h12zM9 -4l-2 5h12z" fill="#7d5c45" w={1.8} />
      <Cut d="M-16 -5L-13 -54H13L17 -5Q0 1 -16 -5Z" fill="#fffaf0" />
      <Line d="M-2 -50Q1 -26 -3 -5M7 -48l4 40" w={1.6} />
      <Line d="M-15 -8Q0 -2 16 -8" w={3} color="#b58e2b" />
      <Line d="M-11 -84L-38 -117" w={10} /><Line d="M-11 -84L-38 -117" w={5.6} color="#916c51" />
      <Cut d="M-13 -52L-15 -84Q0 -94 15 -84L13 -52Z" fill={shirt} />
      <Line d="M14 -82Q23 -66 15 -52" w={10} /><Line d="M14 -82Q23 -66 15 -52" w={5.6} color="#916c51" />
      <Cut d={blob(0, -106, 13, 14, 6)} fill="#916c51" />
      <Cut d="M-11 -110Q-12 -126 3 -124Q18 -121 13 -102Q8 -112 -11 -110Z" fill={INK} w={1.6} />
    </g>
  )
}

/** The Sun coming up between two stones. */
export function SunStones() {
  return (
    <g>
      <InkSun x={0} y={-62} r={36} />
      <Cut d="M-104 -34Q-50 -44 0 -36T104 -36V0H-104Z" fill="#cdb281" edge={5} />
      <Line d="M-84 -14q14 -4 26 0M22 -20q14 -4 28 0M-20 -10q12 -3 20 0" w={1.6} color="#7b5e3b" />
      <InkStone x={-58} y={-8} h={128} /><InkStone x={58} y={-8} h={112} lit />
    </g>
  )
}

/** Palmyras and a falling star. */
export function FallingStar() {
  return (
    <g>
      <InkMeteor from={[96, -196]} to={[-34, -128]} burning fade={1} />
      <InkStar x={-84} y={-176} r={7} /><InkStar x={74} y={-104} r={6} /><InkStar x={-8} y={-190} r={5} />
      <InkPalm x={-62} y={0} h={128} /><InkPalm x={24} y={0} h={96} />
      <Line d="M-104 1Q0 -4 92 1" color={CHALK} />
    </g>
  )
}

/** A lotus on the water, for the five landscapes. */
export function Lotus() {
  const petal = (l: number, w: number) => `M0 -34Q${w} ${-34 - l * 0.5} 0 ${-34 - l}Q${-w} ${-34 - l * 0.5} 0 -34Z`
  return (
    <g>
      <Cut d="M-104 -22Q-60 -36 0 -30T104 -24Q100 -4 60 -4T-40 0Q-100 0 -104 -22Z" fill="#93cad9" w={0} />
      <Line d="M-92 -12q18 -7 34 0t34 0M30 -8q16 -7 32 0t28 -2" w={2} color="#427e95" />
      <Cut d="M-92 -24Q-66 -38 -40 -26Q-52 -14 -66 -22Q-74 -12 -92 -24Z" fill="#71a05e" edge={3} />
      {[[-76, 62, 17], [76, 62, 17], [-52, 82, 20], [52, 82, 20], [-28, 94, 22], [28, 94, 22], [0, 98, 23]].map(([a, l, w]) => (
        <g key={a} transform={`rotate(${a} 0 -34)`}><Cut d={petal(l, w)} fill={Math.abs(a) > 60 ? '#e193b0' : Math.abs(a) > 30 ? '#e9aac1' : '#f0c2d3'} edge={4} /></g>
      ))}
      <Cut d="M-34 -30Q0 -12 34 -30Q18 -46 0 -46T-34 -30Z" fill="#e193b0" />
      <Line d="M66 -150q-8 -12 -12 0q-8 -8 -8 4M-82 -128q-7 -11 -11 0q-7 -7 -7 4" w={2} color={CHALK} />
    </g>
  )
}

/** A palm-leaf book with the planets above it, for Paripadal. */
export function LeafBook() {
  return (
    <g>
      <InkPlanet id="saturn" x={-62} y={-150} r={17} /><InkPlanet id="mars" x={-6} y={-172} r={14} /><InkPlanet id="jupiter" x={56} y={-148} r={20} />
      <InkStar x={-28} y={-124} r={5} /><InkStar x={94} y={-176} r={5} />
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 3 - 4} ${-14 - i * 20}) rotate(${i % 2 ? -2 : 1.5})`}><Cut d={rough([[-98, -11], [94, -13], [98, 8], [-96, 11]], true, i + 2, 2)} fill={i % 2 ? '#d5c190' : '#e3d2a5'} edge={i === 0 || i === 3 ? 4 : 0} /><Line d={`M-82 ${-4}q10 -5 18 0t18 0t18 0M-6 -5q9 -5 17 0t18 0t18 0t16 0M-80 5q10 -4 20 0t20 0M0 4q9 -4 18 0t18 0t18 0`} w={1.5} /><circle cx={-21} r={3} fill={INK} /></g>)}
      <Line d="M-22 -84V-104Q-6 -116 0 -98Q2 -88 -12 -92" w={2.4} color="#9b3b36" />
      <Line d="M40 -92L92 -122" w={7} /><Line d="M42 -93L90 -121" w={3} color="#d8d8dc" /><Cut d="M40 -92l-14 9l9 -14z" fill="#777" w={1.6} />
    </g>
  )
}

/** The Moon over cowrie shells and counting dots, for the Vakya verses. */
export function MoonCount() {
  return (
    <g>
      <Line d="M-92 -58A110 110 0 0 1 88 -76" w={2.2} color={CHALK} />
      {[-78, -34, 16, 60].map((x, i) => <circle key={x} cx={x} cy={[-79, -106, -114, -98][i]} r={4} fill={CHALK} />)}
      <InkMoon x={8} y={-138} r={46} />
      {[-66, -22, 22, 66].map((x, i) => <g key={x} transform={`translate(${x} -24) rotate(${i % 2 ? 14 : -12})`}><Cut d={blob(0, 0, 19, 24, i + 2)} fill="#f6ebd0" edge={4} /><Line d="M0 -16Q-5 0 0 16M-5 -9h9M-6 -2h11M-6 5h11" w={1.7} /></g>)}
    </g>
  )
}

/** A stick, its noon shadow and the Sun. */
export function ShadowStick() {
  return (
    <g>
      <InkSun x={56} y={-162} r={25} />
      <Line d="M44 -130L-52 -14" w={2} color="#b07a29" />
      <Cut d="M-100 -20Q-40 -30 20 -24T100 -20Q80 2 0 0T-100 -20Z" fill="#cdb281" edge={5} />
      <path d="M-2 -16L-58 -14L-56 -7L-2 -8Z" fill={INK} opacity={0.75} />
      <Cut d={rough([[-6, -10], [-5, -122], [5, -122], [6, -10]], true, 3)} fill="#a5794e" edge={4} />
      {[-34, -62, -90].map((y) => <Line key={y} d={`M-5 ${y}h7`} w={1.8} />)}
    </g>
  )
}

/** Mangoes and neem flowers on a leaf, with the Sun, for the Tamil New Year. */
export function NewYearTray() {
  return (
    <g>
      <InkSun x={0} y={-144} r={26} />
      <Cut d="M-104 -20Q-40 -44 104 -30Q70 4 -20 0Q-80 -2 -104 -20Z" fill="#679757" edge={5} />
      <Line d="M-98 -19Q0 -26 100 -28" w={2} />
      {[[-44, -46, -14, '#ecc562'], [2, -54, 10, '#e6b04e'], [48, -46, -8, '#efd074']].map(([x, y, a, c]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><Cut d="M-24 4Q-26 -22 -2 -24Q22 -26 26 -4Q26 20 4 22Q-20 22 -24 4Z" fill={String(c)} edge={4} /><Line d="M-4 -24q2 -10 9 -11" /><Cut d="M4 -34q14 -9 23 0q-12 8 -23 0z" fill="#588b4b" w={1.8} /></g>
      ))}
      {[[-78, -16], [84, -20], [24, -10]].map(([x, y]) => <g key={x} fill="#fffdf6" stroke={INK} strokeWidth={1.4}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - 6} rx={3.2} ry={6} transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r={2.4} fill="#eac45a" /></g>)}
    </g>
  )
}

/** A telescope dome on a hill. */
export function Dome() {
  return (
    <g>
      <InkStar x={-76} y={-168} r={7} /><InkStar x={80} y={-150} r={6} /><InkStar x={62} y={-190} r={5} />
      <Cut d="M-106 0Q-76 -52 -46 -54Q0 -66 50 -52Q80 -46 106 0Z" fill="#89b574" edge={5} />
      <Line d="M-74 -18q10 -6 18 0M40 -22q10 -6 20 0M-12 -14q9 -5 17 0" w={1.8} color="#467039" />
      <path d="M-46 -52V-94A46 46 0 0 1 46 -94V-52Z" fill={EDGE} stroke={EDGE} strokeWidth={9} strokeLinejoin="round" />
      <Cut d={rough([[-42, -52], [-42, -92], [42, -92], [42, -52]], true, 5)} fill="#efe6d2" />
      <Cut d="M-48 -92A48 46 0 0 1 48 -92Z" fill="#c9d3dc" />
      <Cut d="M2 -93Q4 -122 20 -134L36 -124Q24 -112 22 -93Z" fill="#3a4255" w={2} />
      <Cut d="M10 -108L38 -148L52 -138L22 -100Z" fill="#fffaf0" edge={3} />
      <Cut d="M-9 -52V-74H9V-52Z" fill="#945e42" w={2} />
    </g>
  )
}

/** A Chandrayaan-like lander on the Moon. */
export function MoonLander() {
  return (
    <g>
      <InkStar x={-84} y={-158} r={6} /><InkStar x={78} y={-172} r={6} />
      <Cut d="M-106 0Q-90 -34 -40 -38T60 -36Q96 -30 106 0Z" fill="#cfcabd" edge={5} />
      <Cut d={blob(-66, -14, 15, 5, 3)} fill="#a9a394" w={1.8} /><Cut d={blob(70, -14, 12, 4, 4)} fill="#a9a394" w={1.8} />
      {[-1, 1].map((s) => <g key={s}><Line d={`M${s * 30} -78L${s * 58} -30M${s * 14} -62L${s * 54} -40`} w={5.4} /><Line d={`M${s * 30} -78L${s * 58} -30M${s * 14} -62L${s * 54} -40`} w={2} color="#e9e9ee" /><Cut d={`M${s * 58 - 12} -30h24l-4 7h-16z`} fill="#9a9aa4" w={2} /></g>)}
      <Cut d={rough([[-40, -62], [-42, -112], [42, -112], [40, -62]], true, 7)} fill="#d4aa5a" edge={4} />
      <Cut d={rough([[-32, -70], [-33, -104], [-4, -104], [-4, -70]], true, 8)} fill="#4b75b4" w={2} /><Cut d={rough([[5, -70], [5, -104], [33, -104], [32, -70]], true, 9)} fill="#4b75b4" w={2} />
      <Line d="M-18 -104V-70M-32 -87H-4M19 -104V-70M5 -87H33" w={1.4} />
      <Line d="M24 -112V-146" color={CHALK} /><Cut d="M-28 -114Q-26 -134 -6 -136Q-4 -120 -28 -114Z" fill="#fffdf6" w={2} />
      <g transform="translate(0 -176)">
        <Line d="M-30 66V-26" w={3} color={CHALK} />
        <Cut d="M-29 -26H15V-16H-29Z" fill="#ff7a26" w={0.8} /><Cut d="M-29 -16H15V-6H-29Z" fill="#fff" w={0.8} /><Cut d="M-29 -6H15V4H-29Z" fill="#1c8a3e" w={0.8} />
        <circle cx={-7} cy={-11} r={3.4} fill="none" stroke="#1a2f8f" strokeWidth={1.4} />
        <Line d="M-29 -26H15V4H-29" w={2} />
      </g>
    </g>
  )
}

const QUARTERS = [0, 90, 180, 270]
const KOLAMS = {
  /** A square and a diamond woven together, with a loop at each of the eight corners. */
  loops: (
    <>
      {QUARTERS.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <Line d="M-17 -16.5Q0 -15 17 -17C31 -18 38 -21 32 -27C26 -33 17 -36 17 -29V-17" w={3} color={CHALK} />
          <Line d="M-22 0Q-12 -12 0 -22C7 -28 9 -40 0 -40C-9 -40 -7 -28 0 -22" w={3} color={CHALK} />
        </g>
      ))}
      <circle r={3.6} fill="none" stroke={CHALK} strokeWidth={2.6} />
    </>
  ),
  /** An eight-petalled flower with a dot between the petals. */
  flower: (
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <Line d="M0 -11C-11 -20 -8 -33 0 -39C8 -33 11 -20 0 -11Z" w={3} color={CHALK} />
          <circle cx={14} cy={-34} r={2.6} fill={CHALK} />
        </g>
      ))}
      <circle r={5} fill="none" stroke={CHALK} strokeWidth={3} />
    </>
  ),
  /** Two long loops crossing over a ring, round nine dots. */
  knot: (
    <>
      {QUARTERS.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <Line d="M-13 0C-13 -26 -11 -39 0 -39C11 -39 13 -26 13 0" w={3} color={CHALK} />
          <Line d="M0 -25A25 25 0 0 1 25 0" w={3} color={CHALK} />
          <circle cy={-31} r={2.6} fill={CHALK} />
          <circle cx={27} cy={-27} r={2.6} fill={CHALK} />
        </g>
      ))}
      <circle r={3.4} fill={CHALK} />
    </>
  ),
}

/** A kolam in one of three patterns. */
export function Kolam({ x, y, r, tilt = 0, kind = 'loops' }: { x: number; y: number; r: number; tilt?: number; kind?: keyof typeof KOLAMS }) {
  return <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${r / 40})`}>{KOLAMS[kind]}</g>
}

/** A row of temple-border waves with dots. */
export function Waves({ x, y, n = 6 }: { x: number; y: number; n?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Line d={`M0 0${Array.from({ length: n }, () => 'q9 -16 18 0t18 0').join('')}`} w={3} color={CHALK} />
      {Array.from({ length: n }, (_, i) => <g key={i} fill={CHALK}><circle cx={i * 36 + 9} cy={3} r={2.4} /><circle cx={i * 36 + 27} cy={-3} r={2.4} /></g>)}
    </g>
  )
}

/** The home page's card: a temple tower among palmyras and standing stones under a full Moon and two stars. */
export function TempleCard({ label, className = '' }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 320 216" preserveAspectRatio="xMaxYMax slice" role="img" aria-label={label} data-view="ink" className={className}>
      <InkMoon x={112} y={140} r={15} />
      <InkStar x={204} y={106} r={3.4} /><InkStar x={297} y={122} r={4} />
      <path d="M-4 200Q90 190 170 197T324 194V220H-4Z" fill="#4b4048" stroke="#8d8078" strokeWidth={2} />
      <InkStone x={34} y={206} h={50} /><InkStone x={66} y={207} h={42} lit />
      <InkPalm x={156} y={204} h={62} /><InkPalm x={182} y={206} h={46} />
      <g transform="translate(244 206) scale(0.3)"><Temple /></g>
      <g transform="translate(288 207) scale(0.3)"><Watcher /></g>
      <Birds x={168} y={134} />
    </svg>
  )
}

/** A few birds far off. */
export const Birds = ({ x, y }: { x: number; y: number }) => <Line d={`M${x} ${y}q6 -8 10 0q5 -8 11 -1M${x + 30} ${y - 14}q5 -7 9 0q5 -7 10 -1M${x + 34} ${y + 9}q4 -6 8 0q4 -6 8 -1`} w={2} color={CHALK} />
