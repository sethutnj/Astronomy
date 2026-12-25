import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useState } from 'react'
import { Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { wavelengthToCss } from '../../lib/color'

type Band = { name: Bi; min: number; max: number; color: string; see: Bi; telescope: Bi; air: 'yes' | 'partly' | 'no'; everyday: Bi }

// Wavelength limits in metres (log10)
const BANDS: Band[] = [
  { name: bi('Gamma rays', 'காமா கதிர்கள்'), min: -14, max: -11, color: '#c084fc', see: bi('Exploding stars, jets from black holes, gamma-ray bursts', 'வெடிக்கும் விண்மீன்கள், கருந்துளைத் தாரைகள், காமா கதிர் வெடிப்புகள்'), telescope: bi('Fermi (space)', 'ஃபெர்மி (விண்வெளி)'), air: 'no', everyday: bi('Radioactive materials, cancer treatment', 'கதிரியக்கப் பொருட்கள், புற்றுநோய் சிகிச்சை') },
  { name: bi('X-rays', 'X-கதிர்கள்'), min: -11, max: -8, color: '#818cf8', see: bi('Gas at millions of degrees around black holes, the Sun’s corona', 'கருந்துளைகளைச் சுற்றிய பல லட்சம் டிகிரி வாயு, சூரிய ஒளிவட்டம்'), telescope: bi('Chandra, XMM-Newton (space)', 'சந்திரா, XMM-நியூட்டன் (விண்வெளி)'), air: 'no', everyday: bi('Hospital X-rays, airport scanners', 'மருத்துவமனை X-கதிர், விமான நிலையச் சோதனை') },
  { name: bi('Ultraviolet', 'புற ஊதா'), min: -8, max: Math.log10(380e-9), color: '#a78bfa', see: bi('Young, very hot stars', 'இளமையான, மிக வெப்பமான விண்மீன்கள்'), telescope: bi('Hubble, GALEX (space)', 'ஹபிள், GALEX (விண்வெளி)'), air: 'no', everyday: bi('Sunburn, UV lamps', 'வெயிலில் தோல் கருகுதல், UV விளக்குகள்') },
  { name: bi('Visible light', 'காணும் ஒளி'), min: Math.log10(380e-9), max: Math.log10(750e-9), color: '#fde047', see: bi('Stars, planets, galaxies: what our eyes see', 'விண்மீன்கள், கோள்கள், திரள்கள்: நம் கண்கள் காண்பவை'), telescope: bi('Hubble, ground telescopes, your eyes', 'ஹபிள், தரைத் தொலைநோக்கிகள், உங்கள் கண்கள்'), air: 'yes', everyday: bi('Rainbows, light bulbs, screens', 'வானவில், மின்விளக்கு, திரைகள்') },
  { name: bi('Infrared', 'அகச்சிவப்பு'), min: Math.log10(750e-9), max: -3, color: '#fb7185', see: bi('Dust clouds, newborn stars and the most distant galaxies', 'தூசு மேகங்கள், புதிதாகப் பிறந்த விண்மீன்கள், மிகத் தொலைவான திரள்கள்'), telescope: bi('James Webb Space Telescope', 'ஜேம்ஸ் வெப் விண்வெளித் தொலைநோக்கி'), air: 'partly', everyday: bi('TV remotes, heat from your body', 'டிவி ரிமோட், உங்கள் உடலின் வெப்பம்') },
  { name: bi('Microwaves', 'நுண்ணலைகள்'), min: -3, max: Math.log10(0.3), color: '#f97316', see: bi('The leftover glow of the Big Bang (cosmic microwave background)', 'பெருவெடிப்பின் எஞ்சிய ஒளி (அண்டப் பின்னணி நுண்ணலை)'), telescope: bi('Planck (space), ALMA', 'பிளாங்க் (விண்வெளி), ALMA'), air: 'partly', everyday: bi('Microwave ovens, Wi-Fi, mobile phones', 'மைக்ரோவேவ் அடுப்பு, வைஃபை, கைபேசி') },
  { name: bi('Radio waves', 'ரேடியோ அலைகள்'), min: Math.log10(0.3), max: 3, color: '#f59e0b', see: bi('Pulsars, cold hydrogen gas, jets from galaxies', 'பல்சார்கள், குளிர்ந்த ஹைட்ரஜன் வாயு, திரள்களின் தாரைகள்'), telescope: bi('FAST (China), GMRT (India), VLA', 'FAST (சீனா), GMRT (இந்தியா), VLA'), air: 'yes', everyday: bi('Radio, TV broadcasts', 'வானொலி, தொலைக்காட்சி ஒளிபரப்பு') },
]

const SIZES: [number, Bi][] = [
  [-14, bi('an atomic nucleus', 'ஓர் அணுக்கரு')], [-10, bi('an atom', 'ஓர் அணு')], [-7, bi('a virus', 'ஒரு வைரஸ்')], [-5.3, bi('a bacterium', 'ஒரு பாக்டீரியா')], [-4, bi('the width of a hair', 'முடியின் தடிமன்')],
  [-3, bi('a pinhead', 'குண்டூசித் தலை')], [-1.3, bi('a butterfly', 'ஒரு வண்ணத்துப்பூச்சி')], [0.2, bi('a person', 'ஒரு மனிதர்')], [2, bi('a football field', 'ஒரு கால்பந்துத் திடல்')], [3, bi('a small town', 'ஒரு சிறிய ஊர்')],
]

const C = 2.998e8
const H_EV = 4.1357e-15

const bandOf = (logL: number) => BANDS.find((b) => logL >= b.min && logL < b.max) ?? BANDS[BANDS.length - 1]
const sizeOf = (logL: number) => SIZES.reduce((best, s) => (Math.abs(s[0] - logL) < Math.abs(best[0] - logL) ? s : best))[1]

function fmtLength(m: number) {
  if (m >= 1000) return bi(`${(m / 1000).toPrecision(2)} km`, `${(m / 1000).toPrecision(2)} கி.மீ`)
  if (m >= 1) return bi(`${m.toPrecision(2)} m`, `${m.toPrecision(2)} மீ`)
  if (m >= 1e-2) return bi(`${(m * 100).toPrecision(2)} cm`, `${(m * 100).toPrecision(2)} செ.மீ`)
  if (m >= 1e-3) return bi(`${(m * 1000).toPrecision(2)} mm`, `${(m * 1000).toPrecision(2)} மி.மீ`)
  if (m >= 1e-6) return bi(`${(m * 1e6).toPrecision(2)} µm`, `${(m * 1e6).toPrecision(2)} µm`)
  if (m >= 1e-9) return bi(`${(m * 1e9).toPrecision(3)} nm`, `${(m * 1e9).toPrecision(3)} nm`)
  return bi(`${(m * 1e12).toPrecision(2)} pm`, `${(m * 1e12).toPrecision(2)} pm`)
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
  const { lang, t } = useLang()
  const [logL, setLogL] = useState(Math.log10(550e-9))
  const lambda = 10 ** logL
  const band = bandOf(logL)
  const nm = lambda * 1e9
  const visible = band.name[0] === 'Visible light'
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
      title={t('Light is more than we can see', 'கண்ணுக்குத் தெரியாத ஒளி')}
      lead={<>{lang === 'ta' ? <>கண்ணுக்குத் தெரியும் ஒளி <strong className="text-star">மின்காந்த நிறமாலையின்</strong> ஒரு சிறு பகுதி மட்டுமே. எல்லா வகை ஒளியும் ஒன்றே: அலை. <Term id="wavelength">அலைநீளம்</Term> மட்டுமே வேறு. வானியலாளர்கள் அனைத்தையும் பயன்படுத்துகிறார்கள்.</> : <>Visible light is a tiny slice of the <strong className="text-star">electromagnetic spectrum</strong>. Every kind of light is the same thing, a wave, just with a different <Term id="wavelength">wavelength</Term>. Astronomers use all of it.</>}</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-space-950/60 p-4">
          <svg viewBox={`0 -10 ${BAR_W} 250`} className="w-full" role="img" aria-label={t(`${band.name[0]}, wavelength ${fmtLength(lambda)[0]}`, `${band.name[1]}, அலைநீளம் ${fmtLength(lambda)[1]}`)}>
            <path d={wave} fill="none" stroke={waveColor} strokeWidth={3} />
            {BANDS.map((b) => (
              <g key={b.name[0]}>
                <rect x={xOf(b.min)} y={130} width={xOf(b.max) - xOf(b.min)} height={34} fill={b.color} opacity={b === band ? 0.9 : 0.35} />
                <text x={(xOf(b.min) + xOf(b.max)) / 2} y={b.name[0] === 'Visible light' ? 186 : 152} fill={b === band ? '#05060f' : '#f5f3e7'} fontSize={14} fontWeight={600} textAnchor="middle">
                  {b.name[0] === 'Visible light' ? '' : t(b.name[0].split(' ')[0], b.name[1].replace(/ (கதிர்கள்|அலைகள்)$/, ''))}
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
            <text x={xOf(Math.log10(565e-9))} y={182} fill="var(--color-sun)" fontSize={14} textAnchor="middle">{t('visible ↑', 'காணும் ஒளி ↑')}</text>
            <line x1={xOf(logL)} y1={118} x2={xOf(logL)} y2={172} stroke="#fff" strokeWidth={3} />
            <polygon points={`${xOf(logL) - 7},112 ${xOf(logL) + 7},112 ${xOf(logL)},122`} fill="#fff" />
            <text x={0} y={210} fill="var(--color-dim)" fontSize={14}>{t('shorter waves · more energy', 'குறுகிய அலை · அதிக ஆற்றல்')}</text>
            <text x={BAR_W} y={210} fill="var(--color-dim)" fontSize={14} textAnchor="end">{t('longer waves · less energy', 'நீண்ட அலை · குறைந்த ஆற்றல்')}</text>
            {/* Atmosphere transparency */}
            <text x={0} y={232} fill="var(--color-dim)" fontSize={14}>{t('Reaches the ground?', 'தரைக்கு வருமா?')}</text>
            {BANDS.map((b) => (
              <rect key={b.name[0]} x={xOf(b.min)} y={222} width={xOf(b.max) - xOf(b.min)} height={6} fill={b.air === 'yes' ? '#4ade9b' : b.air === 'partly' ? '#facc15' : '#f87171'} opacity={0.8} transform="translate(0 14)" />
            ))}
          </svg>
          <p className="mt-2 text-sm text-dim">{t('The wave drawing is not to scale: real gamma-ray waves are smaller than an atom, radio waves can be longer than a building.', 'அலை வரைபடம் உண்மை அளவில் இல்லை: காமா கதிர் அலை அணுவை விடச் சிறியது; ரேடியோ அலை ஒரு கட்டடத்தை விட நீளமாக இருக்கலாம்.')}</p>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <Slider label={t('Wavelength', 'அலைநீளம்')} value={logL} min={-14} max={3} step={0.02} onChange={setLogL} display={t(...fmtLength(lambda))} accent={waveColor} />
            <div className="flex flex-wrap gap-1.5">
              {BANDS.map((b) => (
                <button key={b.name[0]} type="button" onClick={() => setLogL((b.min + b.max) / 2)} className={`rounded-full border px-2.5 py-1 text-xs ${b === band ? 'border-star text-star' : 'border-space-600 text-dim hover:text-star'}`}>{t(...b.name)}</button>
              ))}
            </div>
          </Panel>
          <Callout color={band.color}>{t(...band.name)}{visible ? ` · ${Math.round(nm)} nm` : ''}</Callout>
          <Panel className="space-y-2 text-dim">
            <p><strong className="text-star">{t('Wave size:', 'அலையின் அளவு:')}</strong> {t('about', 'சுமார்')} {t(...sizeOf(logL))}</p>
            <p><strong className="text-star">{t('Shows us:', 'காட்டுவது:')}</strong> {t(...band.see)}</p>
            <p><strong className="text-star">{t('Telescopes:', 'தொலைநோக்கிகள்:')}</strong> {t(...band.telescope)}</p>
            <p><strong className="text-star">{t('Everyday:', 'அன்றாட வாழ்வில்:')}</strong> {t(...band.everyday)}</p>
            <p><strong className="text-star">{t('Through our air?', 'நம் காற்றைக் கடக்குமா?')}</strong> {band.air === 'yes' ? t('Yes', 'ஆம்') : band.air === 'partly' ? t('Partly', 'ஓரளவு') : t('No: we must go to space', 'இல்லை: விண்வெளிக்குச் செல்ல வேண்டும்')}</p>
          </Panel>
          <BasicOnly>
            <p className="text-dim">{t("Our atmosphere protects us from dangerous gamma rays, X-rays and most UV. That's also why many telescopes must be in space.", 'நம் வளிமண்டலம் ஆபத்தான காமா கதிர், X-கதிர், பெரும்பாலான புற ஊதாவிலிருந்து நம்மைக் காக்கிறது. அதனால்தான் பல தொலைநோக்கிகள் விண்வெளியில் இருக்க வேண்டும்.')}</p>
          </BasicOnly>
          <Advanced title={t('Wave numbers', 'அலையின் கணக்கு')}>
            <div className="grid grid-cols-2 gap-3">
              <Stat label={t('Frequency f = c/λ', 'அதிர்வெண் f = c/λ')} value={fmtSci(C / lambda, 'Hz')} />
              <Stat label={t('Photon energy E = hc/λ', 'ஒளியன் ஆற்றல் E = hc/λ')} value={fmtSci((H_EV * C) / lambda, 'eV')} />
            </div>
            <p className="mt-2">{lang === 'ta' ? <>எல்லா ஒளியும் c ≈ 3 × 10⁸ மீ/வி வேகத்தில் செல்கிறது. அலைநீளம் குறைந்தால் அதிர்வெண்ணும் <Term id="photon">ஒளியன்களின்</Term> ஆற்றலும் கூடும்.</> : <>All light travels at c ≈ 3 × 10⁸ m/s. Shorter wavelength means higher frequency and more energetic <Term id="photon">photons</Term>.</>}</p>
          </Advanced>
        </>
      }
    />
  )
}
