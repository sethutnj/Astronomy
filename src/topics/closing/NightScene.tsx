import { useLang } from '../../hooks/useLang'

/** A point on a body: position (y upwards from the ground) and half-thickness, in hundredths of standing height. */
type Joint = readonly [x: number, y: number, r: number]

/** Smooth outline round two circles, so a chain of them makes a limb that narrows naturally. */
function limb([x1, y1, r1]: Joint, [x2, y2, r2]: Joint) {
  const d = Math.hypot(x2 - x1, y2 - y1)
  const along = Math.atan2(y2 - y1, x2 - x1)
  const open = Math.acos(Math.max(-1, Math.min(1, (r1 - r2) / d)))
  const at = (x: number, y: number, r: number, a: number) => `${(x + r * Math.cos(a)).toFixed(2)} ${(-(y + r * Math.sin(a))).toFixed(2)}`
  return `M${at(x1, y1, r1, along + open)}A${r1} ${r1} 0 1 0 ${at(x1, y1, r1, along - open)}L${at(x2, y2, r2, along - open)}A${r2} ${r2} 0 0 0 ${at(x2, y2, r2, along + open)}Z`
}
const body = (chains: readonly (readonly Joint[])[]) => chains.flatMap((c) => c.slice(1).map((j, i) => limb(c[i], j))).join('')

/**
 * Everyone is seen from the side, facing left and looking up. Lengths follow real proportions:
 * thigh and shin about a quarter of the standing height each, an adult's head about an eighth.
 */
const FATHER = body([
  [[0.5, 8, 8], [3, 17, 6.9], [7, 27, 7.4], [9.5, 34, 6]],
  [[10.5, 36, 3.6], [12.5, 43, 3]],
  // Pointing arm: sleeve, forearm, hand
  [[8, 34.5, 4], [1, 40.5, 3.5], [-4.5, 45.5, 3.1]],
  [[-4.5, 45.5, 2.3], [-9, 50, 2.2], [-15, 56, 1.5], [-18.5, 59.5, 1.7]],
  [[-18, 59.5, 0.9], [-23.5, 65, 0.55]],
  [[-18, 58.4, 1], [-20.6, 59.6, 0.8]],
  // The arm he leans on
  [[11, 34, 3.9], [16.5, 26, 3.4], [19.5, 20, 3]],
  [[19.5, 20, 2.2], [22.5, 12, 2.1], [24, 4, 1.5], [28.5, 1, 1]],
  // Near leg bent, far leg stretched out
  [[-1, 7, 7], [-10, 18, 5.6], [-17, 26, 4.4], [-20.5, 17, 4.1], [-24.5, 5, 2.9]],
  [[-24, 2.6, 2.6], [-30, 2.4, 2.2], [-36, 1.5, 1.4]],
  [[0, 6.5, 6.5], [-14, 11, 5.2], [-23, 13, 4.2], [-34, 7.5, 3.8], [-44, 3.4, 2.5]],
  [[-45, 2.8, 2.6], [-47.5, 8, 2], [-48.6, 12.5, 1.3]],
])
const MOTHER = body([
  [[1, 8.5, 8.5], [2.5, 18, 6.2], [4.5, 27, 6.4], [6, 32.5, 5]],
  [[6.5, 35, 2.9], [7.5, 41, 2.5]],
  // Arms resting round her knees
  [[5, 32, 3.4], [-0.5, 24, 2.9], [-4, 19.5, 2.4], [-12, 21.5, 1.7], [-17.5, 22.5, 1.4], [-20.5, 20.5, 0.9]],
  // Sari over the legs, falling to the feet
  [[-1, 8, 8], [-9, 17, 6.2], [-15.5, 23, 4.6], [-18.5, 13, 5], [-20.5, 3, 3.6]],
  [[-4, 6, 6], [-17, 5, 5]],
  [[-22, 1.7, 1.7], [-28.5, 1, 0.9]],
]) + 'M6 -35.5C10.5 -33 12.6 -27 13 -19C13.3 -11 15 -4 18.5 1L2 1L2 -24Z'
const BOY = body([
  [[0, 8.5, 8.5], [2.5, 18, 7.2], [6.5, 27, 7.4], [9, 32.5, 5.8]],
  [[10, 35, 3.4], [11.5, 41, 3]],
  // Leaning back on both hands
  [[10.5, 32.5, 4], [15, 25, 3.5], [18, 19.5, 3]],
  [[18, 19.5, 2.2], [21.5, 10, 2], [23, 3.5, 1.6], [27.5, 1, 1]],
  [[8, 32, 3.6], [11, 22, 2.8], [14, 12, 2.1], [16, 3.5, 1.6], [12, 1.1, 1]],
  // Knees drawn up, shorts, bare shins
  [[-1, 7.5, 7.5], [-10, 16, 6.2], [-15.5, 21, 5]],
  [[-17, 21.5, 4], [-20.5, 13, 3.5], [-24, 4.5, 2.4]],
  [[-24, 2.6, 2.6], [-30.5, 2.4, 2.2], [-35, 1.6, 1.4]],
  [[-12, 16, 5], [-23, 15.5, 3.8], [-28.5, 9, 3.2], [-33.5, 3.5, 2.2]],
  [[-34, 2.4, 2.4], [-43, 1.6, 1.4]],
])
const GIRL = body([
  [[2.5, 47, 6], [1, 56, 5.4], [-1.5, 65, 6], [-3, 71, 4.6]],
  [[-4, 73, 2.9], [-6, 79.5, 2.6]],
  // One hand on the focus knob
  [[-2.5, 70, 3.3], [-6, 62.5, 2.7], [-9.5, 59, 2.1], [-15.5, 67, 1.6], [-20, 73.5, 1.4], [-22, 76.5, 1.1]],
  [[5, 34, 4], [5.6, 25, 3.2], [6.8, 17, 3.1], [7, 5, 1.9]],
  [[-1.5, 34, 4], [-2, 25, 3.2], [-1.4, 17, 3.1], [-2.4, 5, 1.9]],
  [[7.4, 2.5, 2.4], [2.5, 2.1, 1.8], [-0.8, 1.4, 1.2]],
  [[-2, 2.5, 2.4], [-7, 2.1, 1.8], [-10.2, 1.4, 1.2]],
]) + 'M-4 -57C-5 -47 -8.5 -37 -11 -29C-5 -26.6 0 -28.4 4 -26.8C8 -26 12 -27.6 15 -29.6C12 -38 8.6 -47 7.6 -57Z'

/** A head in profile, chin to the left, one eighth of the standing height. `tip` turns the face up to the sky. */
function Head({ x, y, size = 1, tip, hair }: { x: number; y: number; size?: number; tip: number; hair: 'short' | 'bun' | 'plait' }) {
  return (
    <g transform={`translate(${x} ${-y}) rotate(${tip}) scale(${size})`}>
      {/* Forehead, nose, lips, chin and jaw */}
      <path d="M-4.6 -4.6C-5.3 -3.6 -5.5 -2.5 -5.5 -1.7C-5.4 -1.2 -5.2 -0.9 -5.3 -0.5C-5.7 0.4 -6.6 1.3 -6.9 1.9C-7 2.4 -6.3 2.6 -5.8 2.7C-5.7 3 -6.1 3.2 -6.1 3.6C-6 3.9 -5.7 4 -5.6 4.1C-5.7 4.3 -5.9 4.5 -5.8 4.9C-5.6 5.3 -5.2 5.3 -5.2 5.6C-5.3 6 -5.5 6.4 -5.2 6.9C-4.8 7.6 -3.8 7.6 -3 7.3C-1.6 6.8 -0.6 6 0.4 5.4L4.6 5C5.4 2 5.8 -1 5 -4C3.6 -7 -3 -7.4 -4.6 -4.6Z" />
      {hair === 'short' && <path d="M-5.2 -3.4C-6 -5 -5.2 -6.8 -3.4 -7.3C-2.6 -8.2 -0.8 -8.2 0.2 -7.8C1.8 -8.2 3.4 -7.4 4.2 -6.4C5.8 -5.6 6.4 -3.8 6.2 -2.2C6.7 -0.6 6.2 1.2 5.5 2.2C5.4 3.4 4.8 4.4 4 5L1 2C0 -1 -2 -3 -5.2 -3.4Z" />}
      {hair !== 'short' && <path d="M-5 -3.2C-5.4 -6 -2.8 -7.8 0 -7.8C3.6 -7.8 6.2 -5.4 6.4 -2C6.5 0.8 6 3 5 5C3 6 1.4 4.6 1 2C0 -0.6 -2 -2.6 -5 -3.2Z" />}
      {hair === 'bun' && <path d="M5 -0.4C7 -1.4 9.8 0 9.8 2.4C9.8 4.8 7 5.8 5 4.6C3.8 3.4 3.8 0.8 5 -0.4Z" />}
      {hair === 'plait' && <path d="M4.6 0.6C6.6 0.4 7.6 1.8 7.2 3.4C8.8 5 8.6 7 7.8 8.4C8.8 10.2 8.2 12 7.4 13.2C8 15 7.2 17 6.2 19.4C5 17.4 4.6 15.4 5 13.4C4 11.8 4 10 4.8 8.4C3.6 7 3.4 5 4 3.6C3.4 2.4 3.6 1.2 4.6 0.6Z" />}
    </g>
  )
}

const INK = '#010207'
const VIEW = '0 0 1280 300'
const GROUND = 'M0 236C150 226 300 240 470 244C640 248 760 238 930 241C1080 244 1180 228 1280 232V301H0Z'

/** The foot of the thank-you slide: a family out with a telescope, dark against the last glow of the evening sky. */
export function NightScene() {
  const { t } = useLang()
  return (
    // On narrow screens the picture is wider than the page, so the family stays a good size
    <div className="pointer-events-none fixed bottom-0 left-1/2 -z-10 w-[max(100vw,76rem)] -translate-x-[62%] lg:left-0 lg:w-full lg:translate-x-0">
      <svg viewBox={VIEW} className="block w-full overflow-visible" role="img" aria-label={t('A family out at night: a girl looks through a telescope while the others sit on the ground and look up at the stars', 'இரவில் ஒரு குடும்பம்: ஒரு சிறுமி தொலைநோக்கியில் பார்க்க, மற்றவர்கள் தரையில் அமர்ந்து விண்மீன்களைப் பார்க்கின்றனர்')}>
        <defs>
          <radialGradient id="dusk">
            <stop offset="0" stopColor="#3f7fc4" stopOpacity={0.75} />
            <stop offset="0.35" stopColor="#285a9c" stopOpacity={0.45} />
            <stop offset="0.7" stopColor="#173a70" stopOpacity={0.15} />
            <stop offset="1" stopColor="#0d2247" stopOpacity={0} />
          </radialGradient>
          {/* Rounds the joins between limbs, so a body reads as one shape in clothes */}
          <filter id="soft" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={0.9} />
            <feComponentTransfer><feFuncA type="linear" slope={9} intercept={-4} /></feComponentTransfer>
          </filter>
        </defs>
        <ellipse cx={740} cy={262} rx={940} ry={285} fill="url(#dusk)" />
        <g fill={INK}>
          <path d={GROUND} />
          {/* Telescope on its tripod: legs, mount, tube, dew cap, finder, eyepiece */}
          <g stroke={INK} strokeLinecap="round">
            <path d="M664 183L642 249M664 183L687 249M664 183L667 246M651 222L678 222" strokeWidth={2.6} />
            <path d="M664 190V172" strokeWidth={7} />
            <path d="M682 181L621 135" strokeWidth={9} strokeLinecap="butt" />
            <path d="M628 140L612 128" strokeWidth={12.5} strokeLinecap="butt" />
            <path d="M681 180L690 187" strokeWidth={5.5} strokeLinecap="butt" />
            <path d="M688 185.5L692.5 180" strokeWidth={4} strokeLinecap="butt" />
            <path d="M681 169L664 156" strokeWidth={2.8} />
            <path d="M674 170L672 175M667 164L665 169" strokeWidth={1.6} />
          </g>
          <g transform="translate(702.5 245) scale(0.76)"><path d={GIRL} filter="url(#soft)" /><Head x={-7.2} y={84.5} size={1.1} tip={-4} hair="plait" /></g>
          <g transform="translate(790 243.5) scale(0.8)"><path d={BOY} filter="url(#soft)" /><Head x={11} y={47} size={1.2} tip={24} hair="short" /></g>
          <g transform="translate(850 242.5) scale(1.1)"><path d={MOTHER} filter="url(#soft)" /><Head x={7.6} y={46.5} tip={20} hair="bun" /></g>
          <g transform="translate(932 242.5) scale(1.2)"><path d={FATHER} filter="url(#soft)" /><Head x={12.6} y={48.5} tip={24} hair="short" /></g>
        </g>
      </svg>
    </div>
  )
}
