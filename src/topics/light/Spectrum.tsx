import { useState } from 'react'
import { Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { wavelengthToCss } from '../../lib/color'

type Band = { name: string; min: number; max: number; color: string; see: string; telescope: string; air: 'yes' | 'partly' | 'no'; everyday: string }

// Wavelength limits in metres (log10)
const BANDS: Band[] = [
  { name: 'Gamma rays', min: -14, max: -11, color: '#c084fc', see: 'Exploding stars, jets from black holes, gamma-ray bursts', telescope: 'Fermi (space)', air: 'no', everyday: 'Radioactive materials, cancer treatment' },
  { name: 'X-rays', min: -11, max: -8, color: '#818cf8', see: 'Gas at millions of degrees around black holes, the Sun’s corona', telescope: 'Chandra, XMM-Newton (space)', air: 'no', everyday: 'Hospital X-rays, airport scanners' },
  { name: 'Ultraviolet', min: -8, max: Math.log10(380e-9), color: '#a78bfa', see: 'Young, very hot stars', telescope: 'Hubble, GALEX (space)', air: 'no', everyday: 'Sunburn, UV lamps' },
  { name: 'Visible light', min: Math.log10(380e-9), max: Math.log10(750e-9), color: '#fde047', see: 'Stars, planets, galaxies: what our eyes see', telescope: 'Hubble, ground telescopes, your eyes', air: 'yes', everyday: 'Rainbows, light bulbs, screens' },
  { name: 'Infrared', min: Math.log10(750e-9), max: -3, color: '#fb7185', see: 'Dust clouds, newborn stars and the most distant galaxies', telescope: 'James Webb Space Telescope', air: 'partly', everyday: 'TV remotes, heat from your body' },
  { name: 'Microwaves', min: -3, max: Math.log10(0.3), color: '#f97316', see: 'The leftover glow of the Big Bang (cosmic microwave background)', telescope: 'Planck (space), ALMA', air: 'partly', everyday: 'Microwave ovens, Wi-Fi, mobile phones' },
  { name: 'Radio waves', min: Math.log10(0.3), max: 3, color: '#f59e0b', see: 'Pulsars, cold hydrogen gas, jets from galaxies', telescope: 'FAST (China), GMRT (India), VLA', air: 'yes', everyday: 'Radio, TV broadcasts' },
]

const SIZES: [number, string][] = [
  [-14, 'an atomic nucleus'], [-10, 'an atom'], [-7, 'a virus'], [-5.3, 'a bacterium'], [-4, 'the width of a hair'],
  [-3, 'a pinhead'], [-1.3, 'a butterfly'], [0.2, 'a person'], [2, 'a football field'], [3, 'a small town'],
]

const C = 2.998e8
const H_EV = 4.1357e-15

const bandOf = (logL: number) => BANDS.find((b) => logL >= b.min && logL < b.max) ?? BANDS[BANDS.length - 1]
const sizeOf = (logL: number) => SIZES.reduce((best, s) => (Math.abs(s[0] - logL) < Math.abs(best[0] - logL) ? s : best))[1]

function fmtLength(m: number) {
  if (m >= 1000) return `${(m / 1000).toPrecision(2)} km`
  if (m >= 1) return `${m.toPrecision(2)} m`
  if (m >= 1e-2) return `${(m * 100).toPrecision(2)} cm`
  if (m >= 1e-3) return `${(m * 1000).toPrecision(2)} mm`
  if (m >= 1e-6) return `${(m * 1e6).toPrecision(2)} µm`
  if (m >= 1e-9) return `${(m * 1e9).toPrecision(3)} nm`
  return `${(m * 1e12).toPrecision(2)} pm`
}
const fmtSci = (v: number, unit: string) => {
  const e = Math.floor(Math.log10(v))
  const m = v / 10 ** e
  const sup = String(e).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d])
  return `${m.toFixed(1)} × 10${sup} ${unit}`
}

const BAR_W = 640
const xOf = (logL: number) => ((logL + 14) / 17) * BAR_W

export function SpectrumSlide() {
  const [logL, setLogL] = useState(Math.log10(550e-9))
  const lambda = 10 ** logL
  const band = bandOf(logL)
  const nm = lambda * 1e9
  const visible = band.name === 'Visible light'
  const waveColor = visible ? wavelengthToCss(nm) : band.color
  // Number of wave cycles drawn: more for shorter wavelengths
  const cycles = 2 + ((3 - logL) / 17) * 26
  const wave = Array.from({ length: 401 }, (_, i) => {
    const x = (i / 400) * BAR_W
    return `${i ? 'L' : 'M'} ${x.toFixed(1)} ${(60 + 32 * Math.sin((i / 400) * cycles * Math.PI * 2)).toFixed(1)}`
  }).join(' ')

  return (
    <DemoSlide
      kicker="Light & Telescopes · 1"
      title="Light is more than we can see"
      lead={<>Visible light is a tiny slice of the <strong className="text-star">electromagnetic spectrum</strong>. Every kind of light is the same thing, a wave, just with a different <Term id="wavelength">wavelength</Term>. Astronomers use all of it.</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-space-950/60 p-4">
          <svg viewBox={`0 -10 ${BAR_W} 250`} className="w-full" role="img" aria-label={`${band.name}, wavelength ${fmtLength(lambda)}`}>
            <path d={wave} fill="none" stroke={waveColor} strokeWidth={3} />
            {BANDS.map((b) => (
              <g key={b.name}>
                <rect x={xOf(b.min)} y={130} width={xOf(b.max) - xOf(b.min)} height={34} fill={b.color} opacity={b === band ? 0.9 : 0.35} />
                <text x={(xOf(b.min) + xOf(b.max)) / 2} y={b.name === 'Visible light' ? 186 : 152} fill={b === band ? '#05060f' : '#f5f3e7'} fontSize={14} fontWeight={600} textAnchor="middle">
                  {b.name === 'Visible light' ? '' : b.name.split(' ')[0]}
                </text>
              </g>
            ))}
            {/* Rainbow inside the visible band */}
            {Array.from({ length: 20 }, (_, i) => {
              const n = 380 + (i / 20) * 370
              const x0 = xOf(Math.log10(n * 1e-9))
              const x1 = xOf(Math.log10((n + 18.5) * 1e-9))
              return <rect key={i} x={x0} y={130} width={x1 - x0 + 0.5} height={34} fill={wavelengthToCss(n)} />
            })}
            <text x={xOf(Math.log10(565e-9))} y={182} fill="var(--color-sun)" fontSize={14} textAnchor="middle">visible ↑</text>
            <line x1={xOf(logL)} y1={118} x2={xOf(logL)} y2={172} stroke="#fff" strokeWidth={3} />
            <polygon points={`${xOf(logL) - 7},112 ${xOf(logL) + 7},112 ${xOf(logL)},122`} fill="#fff" />
            <text x={0} y={210} fill="var(--color-dim)" fontSize={14}>shorter waves · more energy</text>
            <text x={BAR_W} y={210} fill="var(--color-dim)" fontSize={14} textAnchor="end">longer waves · less energy</text>
            {/* Atmosphere transparency */}
            <text x={0} y={232} fill="var(--color-dim)" fontSize={14}>Reaches the ground?</text>
            {BANDS.map((b) => (
              <rect key={b.name} x={xOf(b.min)} y={222} width={xOf(b.max) - xOf(b.min)} height={6} fill={b.air === 'yes' ? '#4ade9b' : b.air === 'partly' ? '#facc15' : '#f87171'} opacity={0.8} transform="translate(0 14)" />
            ))}
          </svg>
          <p className="mt-2 text-sm text-dim">The wave drawing is not to scale: real gamma-ray waves are smaller than an atom, radio waves can be longer than a building.</p>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <Slider label="Wavelength" value={logL} min={-14} max={3} step={0.02} onChange={setLogL} display={fmtLength(lambda)} accent={waveColor} />
            <div className="flex flex-wrap gap-1.5">
              {BANDS.map((b) => (
                <button key={b.name} type="button" onClick={() => setLogL((b.min + b.max) / 2)} className={`rounded-full border px-2.5 py-1 text-xs ${b === band ? 'border-star text-star' : 'border-space-600 text-dim hover:text-star'}`}>{b.name}</button>
              ))}
            </div>
          </Panel>
          <Callout color={band.color}>{band.name}{visible ? ` · ${Math.round(nm)} nm` : ''}</Callout>
          <Panel className="space-y-2 text-dim">
            <p><strong className="text-star">Wave size:</strong> about {sizeOf(logL)}</p>
            <p><strong className="text-star">Shows us:</strong> {band.see}</p>
            <p><strong className="text-star">Telescopes:</strong> {band.telescope}</p>
            <p><strong className="text-star">Everyday:</strong> {band.everyday}</p>
            <p><strong className="text-star">Through our air?</strong> {band.air === 'yes' ? 'Yes' : band.air === 'partly' ? 'Partly' : 'No: we must go to space'}</p>
          </Panel>
          <BasicOnly>
            <p className="text-dim">Our atmosphere protects us from dangerous gamma rays, X-rays and most UV. That's also why many telescopes must be in space.</p>
          </BasicOnly>
          <Advanced title="Wave numbers">
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Frequency f = c/λ" value={fmtSci(C / lambda, 'Hz')} />
              <Stat label="Photon energy E = hc/λ" value={fmtSci((H_EV * C) / lambda, 'eV')} />
            </div>
            <p className="mt-2">All light travels at c ≈ 3 × 10⁸ m/s. Shorter wavelength means higher frequency and more energetic <Term id="photon">photons</Term>.</p>
          </Advanced>
        </>
      }
    />
  )
}
