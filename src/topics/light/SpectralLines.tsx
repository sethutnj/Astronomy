import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useState } from 'react'
import { Callout, DemoSlide, Panel } from '../../components/DemoSlide'
import { Segmented } from '../../components/Controls'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { wavelengthToCss } from '../../lib/color'

/** Main visible lines in nm (approximate laboratory wavelengths). */
const ELEMENTS: Record<string, { name: Bi; lines: number[] }> = {
  H: { name: bi('Hydrogen', 'ஹைட்ரஜன்'), lines: [410.2, 434.0, 486.1, 656.3] },
  He: { name: bi('Helium', 'ஹீலியம்'), lines: [447.1, 471.3, 492.2, 501.6, 587.6, 667.8, 706.5] },
  Na: { name: bi('Sodium', 'சோடியம்'), lines: [589.0, 589.6] },
  Ca: { name: bi('Calcium', 'கால்சியம்'), lines: [393.4, 396.8, 422.7] },
  Mg: { name: bi('Magnesium', 'மக்னீசியம்'), lines: [516.7, 517.3, 518.4] },
  Ne: { name: bi('Neon', 'நியான்'), lines: [585.2, 588.2, 594.5, 607.4, 614.3, 616.4, 621.7, 626.6, 633.4, 640.2, 650.7, 659.9, 692.9, 703.2] },
  Hg: { name: bi('Mercury', 'பாதரசம்'), lines: [404.7, 435.8, 546.1, 577.0, 579.1] },
}
type El = keyof typeof ELEMENTS

const MYSTERIES: { name: Bi; elements: El[]; reveal: Bi }[] = [
  { name: bi('Mystery star 1', 'மர்ம விண்மீன் 1'), elements: ['H', 'Na', 'Ca', 'Mg'], reveal: bi('A Sun-like star: hydrogen plus metals such as sodium, calcium and magnesium.', 'சூரியன் போன்ற விண்மீன்: ஹைட்ரஜனுடன் சோடியம், கால்சியம், மக்னீசியம் போன்ற உலோகங்கள்.') },
  { name: bi('Mystery star 2', 'மர்ம விண்மீன் 2'), elements: ['H', 'He'], reveal: bi('A very hot blue star: only hydrogen and helium lines show up strongly.', 'மிக வெப்பமான நீல விண்மீன்: ஹைட்ரஜன், ஹீலியம் கோடுகள் மட்டுமே தெளிவாகத் தெரிகின்றன.') },
  { name: bi('Mystery star 3', 'மர்ம விண்மீன் 3'), elements: ['H', 'Ca'], reveal: bi('A white A-type star like Vega, with strong hydrogen and some calcium.', 'வேகா போன்ற வெள்ளை A வகை விண்மீன்: வலுவான ஹைட்ரஜன், சிறிது கால்சியம்.') },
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
  const { lang, t } = useLang()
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
      title={t('Barcodes of the elements', 'தனிமங்களின் பட்டைக்குறி')}
      lead={<>{lang === 'ta' ? <>விண்மீன் ஒளியை <Term id="spectrum">நிறமாலையாக</Term> விரித்தால் மெல்லிய கோடுகள் தெரியும். ஒவ்வொரு தனிமத்துக்கும் தனி வடிவம் உண்டு, பட்டைக்குறி போல. விண்மீன்களுக்குச் செல்லாமலே அவை எதனால் ஆனவை என்பதை இப்படித்தான் அறிகிறோம்.</> : <>Spread starlight into a <Term id="spectrum">spectrum</Term> and you see thin lines. Every element makes its own pattern, like a barcode. That's how we know what stars are made of without ever visiting them.</>}</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-space-950/60 p-4">
          <svg viewBox={`-10 -20 ${SW + 20} 215`} className="w-full" role="img" aria-label={mode === 'explore' ? t(`Spectrum lines of ${ELEMENTS[element].name[0]}`, `${ELEMENTS[element].name[1]}: நிறமாலைக் கோடுகள்`) : t('Mystery star spectrum compared with your guess', 'மர்ம விண்மீனின் நிறமாலையும் உங்கள் ஊகமும்')}>
            {mode === 'explore' ? (
              <>
                <Strip lines={ELEMENTS[element].lines} mode="emission" label={t(`Glowing ${ELEMENTS[element].name[0].toLowerCase()} gas: bright lines (emission)`, `ஒளிரும் ${ELEMENTS[element].name[1]} வாயு: ஒளிர்ந்த கோடுகள் (உமிழ்வு)`)} />
                <g transform="translate(0 100)">
                  <Strip lines={ELEMENTS[element].lines} mode="absorption" label={t(`Starlight through ${ELEMENTS[element].name[0].toLowerCase()}: dark lines (absorption)`, `${ELEMENTS[element].name[1]} வழியே விண்மீன் ஒளி: இருண்ட கோடுகள் (உட்கவர்வு)`)} />
                </g>
              </>
            ) : (
              <>
                <Strip lines={targetLines} mode="absorption" label={t(`${target.name[0]}: its spectrum`, `${target.name[1]}: அதன் நிறமாலை`)} />
                <g transform="translate(0 100)">
                  <Strip lines={guessLines} mode="emission" label={t('Your guess: lines from the elements you picked', 'உங்கள் ஊகம்: தேர்ந்தெடுத்த தனிமங்களின் கோடுகள்')} />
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
            <Segmented label={t('Mode', 'முறை')} value={mode} onChange={setMode} options={[{ value: 'explore', label: t('Explore elements', 'தனிமங்கள்') }, { value: 'mystery', label: t('Mystery star game', 'மர்ம விண்மீன்') }]} />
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
                    <div className="text-[0.65rem] leading-tight">{t(...ELEMENTS[e].name)}</div>
                  </button>
                )
              })}
            </div>
            {mode === 'mystery' && (
              <div className="flex gap-2">
                <button type="button" onClick={() => setChecked(true)} className="flex-1 rounded-full bg-sun py-1.5 font-semibold text-space-950 hover:brightness-110">{t('Check', 'சரிபார்')}</button>
                <button
                  type="button"
                  onClick={() => {
                    setMystery((m) => (m + 1) % MYSTERIES.length)
                    setGuess([])
                    setChecked(false)
                  }}
                  className="rounded-full border border-space-600 px-3 text-sm text-dim hover:text-star"
                >
                  {t('Next star', 'அடுத்த விண்மீன்')}
                </button>
              </div>
            )}
          </Panel>
          {mode === 'mystery' && checked && (
            <Callout color={correct ? 'var(--color-aurora)' : '#fb923c'}>
              {correct ? t(`Correct! ${target.reveal[0]}`, `சரி! ${target.reveal[1]}`) : t('Not quite: line up every dark line with one of yours, with no extras.', 'இன்னும் இல்லை: ஒவ்வோர் இருண்ட கோடும் உங்கள் கோட்டுடன் பொருந்த வேண்டும்; கூடுதல் கோடுகள் இருக்கக் கூடாது.')}
            </Callout>
          )}
          {mode === 'explore' && (
            <BasicOnly>
              <p className="text-dim">{t("Hot glowing gas gives bright lines. Cooler gas in front of a star absorbs the very same colours, leaving dark gaps. Helium was discovered in the Sun's spectrum in 1868, before it was found on Earth!", 'வெப்பமான வாயு ஒளிர்ந்த கோடுகளைத் தரும். விண்மீன் முன் உள்ள குளிர்ந்த வாயு அதே நிறங்களை உறிஞ்சி, இருண்ட இடைவெளிகளை விடும். ஹீலியம் பூமியில் கண்டறியப்படும் முன்பே, 1868-இல் சூரியனின் நிறமாலையில் கண்டறியப்பட்டது!')}</p>
            </BasicOnly>
          )}
          <Advanced title={t('Why lines?', 'ஏன் கோடுகள்?')}>
            <p>{t('Electrons in atoms can only have certain energy levels. Jumping between levels emits or absorbs a photon of exactly ΔE = hc/λ.', 'அணுவில் எலக்ட்ரான்களுக்குக் குறிப்பிட்ட ஆற்றல் மட்டங்கள் மட்டுமே உண்டு. மட்டம் மாறும்போது சரியாக ΔE = hc/λ ஆற்றலுள்ள ஒளியன் உமிழப்படும் அல்லது உறிஞ்சப்படும்.')}</p>
            <p className="mt-2">{t("Hydrogen's visible lines (the Balmer series) come from jumps down to level 2: 1/λ = R(1/2² − 1/n²), with R = 1.097 × 10⁷ m⁻¹. n = 3 gives the red 656 nm line.", 'ஹைட்ரஜனின் காணும் கோடுகள் (பால்மர் வரிசை) 2-ஆம் மட்டத்துக்கு இறங்குவதால் வருகின்றன: 1/λ = R(1/2² − 1/n²), R = 1.097 × 10⁷ m⁻¹. n = 3 எனில் சிவப்பு 656 nm கோடு.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
