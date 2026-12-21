import { useState } from 'react'
import { Callout, DemoSlide, Panel } from '../../components/DemoSlide'
import { Segmented } from '../../components/Controls'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { wavelengthToCss } from '../../lib/color'

/** Main visible lines in nm (approximate laboratory wavelengths). */
const ELEMENTS: Record<string, { name: string; lines: number[] }> = {
  H: { name: 'Hydrogen', lines: [410.2, 434.0, 486.1, 656.3] },
  He: { name: 'Helium', lines: [447.1, 471.3, 492.2, 501.6, 587.6, 667.8, 706.5] },
  Na: { name: 'Sodium', lines: [589.0, 589.6] },
  Ca: { name: 'Calcium', lines: [393.4, 396.8, 422.7] },
  Mg: { name: 'Magnesium', lines: [516.7, 517.3, 518.4] },
  Ne: { name: 'Neon', lines: [585.2, 588.2, 594.5, 607.4, 614.3, 616.4, 621.7, 626.6, 633.4, 640.2, 650.7, 659.9, 692.9, 703.2] },
  Hg: { name: 'Mercury', lines: [404.7, 435.8, 546.1, 577.0, 579.1] },
}
type El = keyof typeof ELEMENTS

const MYSTERIES: { name: string; elements: El[]; reveal: string }[] = [
  { name: 'Mystery star 1', elements: ['H', 'Na', 'Ca', 'Mg'], reveal: 'A Sun-like star: hydrogen plus metals such as sodium, calcium and magnesium.' },
  { name: 'Mystery star 2', elements: ['H', 'He'], reveal: 'A very hot blue star: only hydrogen and helium lines show up strongly.' },
  { name: 'Mystery star 3', elements: ['H', 'Ca'], reveal: 'A white A-type star like Vega, with strong hydrogen and some calcium.' },
]

const NM_MIN = 380
const NM_MAX = 720
const SW = 640
const x = (nm: number) => ((nm - NM_MIN) / (NM_MAX - NM_MIN)) * SW

function Strip({ lines, mode, label }: { lines: number[]; mode: 'emission' | 'absorption'; label: string }) {
  return (
    <g>
      <text x={0} y={-6} fill="var(--color-dim)" fontSize={15}>{label}</text>
      {mode === 'absorption' ? (
        Array.from({ length: 170 }, (_, i) => {
          const nm = NM_MIN + (i / 170) * (NM_MAX - NM_MIN)
          return <rect key={i} x={x(nm)} y={0} width={SW / 170 + 0.6} height={64} fill={wavelengthToCss(nm)} />
        })
      ) : (
        <rect x={0} y={0} width={SW} height={64} fill="#05060f" />
      )}
      {lines.map((nm, i) => (
        <rect key={`${nm}-${i}`} x={x(nm) - 1.5} y={0} width={3} height={64} fill={mode === 'absorption' ? '#000' : wavelengthToCss(nm)} />
      ))}
      <rect x={0} y={0} width={SW} height={64} fill="none" stroke="var(--color-space-600)" />
    </g>
  )
}

export function SpectralLinesSlide() {
  const [mode, setMode] = useState<'explore' | 'mystery'>('explore')
  const [element, setElement] = useState<El>('H')
  const [mystery, setMystery] = useState(0)
  const [guess, setGuess] = useState<El[]>([])
  const [checked, setChecked] = useState(false)

  const target = MYSTERIES[mystery]
  const targetLines = target.elements.flatMap((e) => ELEMENTS[e].lines)
  const guessLines = guess.flatMap((e) => ELEMENTS[e].lines)
  const correct = guess.length === target.elements.length && target.elements.every((e) => guess.includes(e))

  const toggle = (e: El) => {
    setChecked(false)
    setGuess((g) => (g.includes(e) ? g.filter((x) => x !== e) : [...g, e]))
  }

  return (
    <DemoSlide
      fact="spectral-lines"
      kicker="Light & Telescopes · 2"
      title="Barcodes of the elements"
      lead={<>Spread starlight into a <Term id="spectrum">spectrum</Term> and you see thin lines. Every element makes its own pattern, like a barcode. That's how we know what stars are made of without ever visiting them.</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-space-950/60 p-4">
          <svg viewBox={`-10 -20 ${SW + 20} 215`} className="w-full" role="img" aria-label={mode === 'explore' ? `Spectrum lines of ${ELEMENTS[element].name}` : 'Mystery star spectrum compared with your guess'}>
            {mode === 'explore' ? (
              <>
                <Strip lines={ELEMENTS[element].lines} mode="emission" label={`Glowing ${ELEMENTS[element].name.toLowerCase()} gas: bright lines (emission)`} />
                <g transform="translate(0 100)">
                  <Strip lines={ELEMENTS[element].lines} mode="absorption" label={`Starlight through ${ELEMENTS[element].name.toLowerCase()}: dark lines (absorption)`} />
                </g>
              </>
            ) : (
              <>
                <Strip lines={targetLines} mode="absorption" label={`${target.name}: its spectrum`} />
                <g transform="translate(0 100)">
                  <Strip lines={guessLines} mode="emission" label="Your guess: lines from the elements you picked" />
                </g>
              </>
            )}
            {[400, 450, 500, 550, 600, 650, 700].map((nm) => (
              <text key={nm} x={x(nm)} y={186} fill="var(--color-dim)" fontSize={15} textAnchor="middle">{nm} nm</text>
            ))}
          </svg>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <Segmented label="Mode" value={mode} onChange={setMode} options={[{ value: 'explore', label: 'Explore elements' }, { value: 'mystery', label: 'Mystery star game' }]} />
            <div className="grid grid-cols-4 gap-1.5">
              {(Object.keys(ELEMENTS) as El[]).map((e) => {
                const active = mode === 'explore' ? e === element : guess.includes(e)
                return (
                  <button
                    key={e}
                    type="button"
                    onClick={() => (mode === 'explore' ? setElement(e) : toggle(e))}
                    aria-pressed={active}
                    className={`rounded-lg border py-1.5 text-center ${active ? 'border-star bg-space-700 text-star' : 'border-space-700 text-dim hover:text-star'}`}
                  >
                    <div className="text-lg font-bold">{e}</div>
                    <div className="text-[0.65rem] leading-tight">{ELEMENTS[e].name}</div>
                  </button>
                )
              })}
            </div>
            {mode === 'mystery' && (
              <div className="flex gap-2">
                <button type="button" onClick={() => setChecked(true)} className="flex-1 rounded-full bg-sun py-1.5 font-semibold text-space-950 hover:brightness-110">Check</button>
                <button
                  type="button"
                  onClick={() => {
                    setMystery((m) => (m + 1) % MYSTERIES.length)
                    setGuess([])
                    setChecked(false)
                  }}
                  className="rounded-full border border-space-600 px-3 text-sm text-dim hover:text-star"
                >
                  Next star
                </button>
              </div>
            )}
          </Panel>
          {mode === 'mystery' && checked && (
            <Callout color={correct ? 'var(--color-aurora)' : '#fb923c'}>
              {correct ? `Correct! ${target.reveal}` : 'Not quite: line up every dark line with one of yours, with no extras.'}
            </Callout>
          )}
          {mode === 'explore' && (
            <BasicOnly>
              <p className="text-dim">Hot glowing gas gives bright lines. Cooler gas in front of a star absorbs the very same colours, leaving dark gaps. Helium was discovered in the Sun's spectrum in 1868, before it was found on Earth!</p>
            </BasicOnly>
          )}
          <Advanced title="Why lines?">
            <p>Electrons in atoms can only have certain energy levels. Jumping between levels emits or absorbs a photon of exactly ΔE = hc/λ.</p>
            <p className="mt-2">Hydrogen's visible lines (the Balmer series) come from jumps down to level 2: 1/λ = R(1/2² − 1/n²), with R = 1.097 × 10⁷ m⁻¹. n = 3 gives the red 656 nm line.</p>
          </Advanced>
        </>
      }
    />
  )
}
