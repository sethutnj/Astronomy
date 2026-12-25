import { useMemo, useSyncExternalStore } from 'react'
import type { Item, Pt, ViewBox } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'
import { useLang } from '../../hooks/useLang'
import { useWide } from '../../hooks/useWide'

/** The picture is always 800 units tall and as wide as the window makes it. */
const TALL = 800

const onResize = (tell: () => void) => {
  window.addEventListener('resize', tell)
  return () => window.removeEventListener('resize', tell)
}

type Craters = readonly (readonly [x: number, y: number, r: number])[]
/** Across the width (0 to 1), down the ground from the skyline (0 to 1), and radius. */
const WIDE_CRATERS: Craters = [[0.06, 0.12, 36], [0.46, 0.13, 40], [0.95, 0.12, 40], [0.29, 0.07, 26], [0.7, 0.045, 24], [0.47, 0.5, 46], [0.655, 0.86, 66], [0.985, 0.84, 58], [0.4, 0.93, 44]]
const TALL_CRATERS: Craters = [[0.1, 0.1, 15], [0.8, 0.05, 14], [0.09, 0.8, 26], [0.78, 0.95, 24]]

/** The larger rocks: across the width (0 to 1), picture height below the skyline, and radius. */
const WIDE_BOULDERS: Craters = [[0.03, 26, 9], [0.36, 20, 8], [0.5, 30, 10], [0.52, 38, 6], [0.87, 30, 8], [0.7, 172, 9], [0.585, 290, 19], [0.615, 306, 10], [0.885, 300, 16], [0.905, 314, 8], [0.985, 236, 17], [0.02, 316, 20]]
const TALL_BOULDERS: Craters = [[0.06, 26, 5], [0.95, 22, 6], [0.07, 120, 9], [0.13, 132, 5], [0.93, 176, 10], [0.3, 186, 8], [0.55, 196, 6]]

function plan(w: number, h: number, wide: boolean) {
  const px = TALL / h
  const W = w * px
  const skyline = wide ? 456 : TALL - 212 * px
  const phone = Math.min(1, W / 370)
  const earth = wide ? { x: W * 0.75, y: 238, r: 114 } : { x: W - 92 * phone, y: 352 * px, r: 58 * phone }
  const flag = wide ? { x: W * 0.6, y: 556, size: 176 } : { x: W * 0.2, y: skyline + 58, size: 104 * phone }
  const lander = wide ? { x: W * 0.78, y: 596, size: 122 } : { x: W * 0.57, y: skyline + 80, size: 84 * phone }
  // Right round the lander, near and far. With room beside the words, round the flag as well
  const west: Pt[] = W > 1400 ? [[0.62, 648], [0.57, 600], [0.565, 545], [0.62, 512]] : [[0.68, 640], [0.665, 580], [0.69, 520]]
  const path: Pt[] = wide
    ? ([[0.92, 662], [0.86, 702], [0.76, 694], ...west, [0.74, 502], [0.84, 512], [0.92, 548], [0.95, 604]] as Pt[]).map(([x, y]) => [x * W, y])
    : ([[0.87, 122], [0.68, 158], [0.42, 146], [0.3, 104], [0.36, 58], [0.56, 34], [0.8, 44], [0.92, 78]] as Pt[]).map(([x, y]) => [x * W, skyline + y])
  const items: Item[] = [
    // Lit from above, as the astronauts of Apollo saw it rise
    { k: 'earth', ...earth, z: -300, turn: -170, pitch: -8, tilt: 0, sun: [0.12, 0.93, 0.34], night: 0.008, detail: 5 },
    {
      k: 'moonland', skyline, flag, lander,
      craters: (wide ? WIDE_CRATERS : TALL_CRATERS).map(([x, y, r]) => [x * W, skyline + 8 + y * (TALL - skyline), r]),
      boulders: (wide ? WIDE_BOULDERS : TALL_BOULDERS).map(([x, y, r]) => [x * W, skyline + y, r]),
      // Nothing behind the QR code and contacts
      clear: wide ? [W * 0.04, 500, W * 0.57, 764] : undefined,
      orbiter: { y: wide ? 412 : skyline - 22, size: wide ? 46 : 30 * phone, seconds: 70 },
      rover: { size: wide ? 66 : 44 * phone, seconds: 75, path },
    },
  ]
  return { viewBox: [0, 0, W, TALL] as ViewBox, items, earth, skyline, lift: TALL / 2 - skyline + 70 }
}

/** Behind the whole thank-you slide: the Earth rising over the Moon, after the Apollo photographs. */
export function MoonScene() {
  const { t } = useLang()
  const wide = useWide()
  const size = useSyncExternalStore(onResize, () => `${window.innerWidth} ${window.innerHeight}`)
  const { viewBox, items, earth, skyline, lift } = useMemo(() => {
    const [w, h] = size.split(' ').map(Number)
    return plan(w, h, wide)
  }, [size, wide])
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Stage3D
        viewBox={viewBox}
        lift={lift}
        className="w-full"
        label={t('The Earth rising over the Moon, with the Indian flag, a lander and a rover on the ground and an orbiter passing over', 'நிலவின் அடிவானத்தில் எழும் பூமி; தரையில் இந்தியக் கொடி, தரையிறங்கி, உலாவி; மேலே கடந்து செல்லும் சுற்றுக்கலன்')}
        items={items}
        under={
          <>
            <defs>
              <radialGradient id="rise-air">
                <stop offset="86%" stopColor="#7cc4ff" stopOpacity={0.55} />
                <stop offset="92%" stopColor="#4b8fe0" stopOpacity={0.16} />
                <stop offset="100%" stopColor="#4b8fe0" stopOpacity={0} />
              </radialGradient>
              <linearGradient id="rise-side" x1={0} y1={0} x2={0} y2={1}>
                <stop offset="25%" stopColor="#fff" />
                <stop offset="60%" stopColor="#fff" stopOpacity={0} />
              </linearGradient>
              <mask id="rise-mask" maskContentUnits="objectBoundingBox"><rect width={1} height={1} fill="url(#rise-side)" /></mask>
            </defs>
            {/* Air glowing along the sunlit top */}
            <circle cx={earth.x} cy={earth.y} r={earth.r * 1.14} fill="url(#rise-air)" mask="url(#rise-mask)" />
          </>
        }
      >
        {(flat) => flat && <><circle cx={earth.x} cy={earth.y} r={earth.r} fill="#1d5f9e" /><rect y={skyline} width={viewBox[2]} height={TALL - skyline} fill="#55555b" /></>}
      </Stage3D>
    </div>
  )
}
