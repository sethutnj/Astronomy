import { useLang } from '../../hooks/useLang'
import { AnimatePresence, motion } from 'framer-motion'
import { Suspense, lazy, useState } from 'react'
import { Segmented, Slider } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { ErrorBoundary } from '../../components/ErrorBoundary'
import { Advanced } from '../../components/LevelContent'
import { PLANETS, formatPeriod } from './planets'

const OrreryScene = lazy(() => import('./OrreryScene'))

function Loading({ text }: { text: string }) {
  return <div className="grid h-full place-items-center text-dim">{text}</div>
}

export function OrrerySlide() {
  const { t } = useLang()
  const [speed, setSpeed] = useState(30)
  const [selected, setSelected] = useState<string | null>('earth')
  const [labels, setLabels] = useState<'on' | 'off'>('on')
  const [orbits, setOrbits] = useState<'on' | 'off'>('on')
  const planet = PLANETS.find((p) => p.id === selected)

  return (
    <DemoSlide
      kicker="The Solar System · 1"
      title={t('Our neighbourhood in 3D', 'நம் சூரியக் குடும்பம், முப்பரிமாணத்தில்')}
      lead={t('Eight planets orbit the Sun. Drag to rotate, scroll or pinch to zoom, and click a planet to learn about it. (Sizes and distances are squeezed to fit; the next slide shows the true scale.)', 'எட்டுக் கோள்கள் சூரியனைச் சுற்றுகின்றன. இழுத்துத் திருப்புங்கள், உருட்டிப் பெரிதாக்குங்கள், ஒரு கோளைக் கிளிக் செய்து அறியுங்கள். (அளவுகளும் தொலைவுகளும் சுருக்கப்பட்டுள்ளன; உண்மை அளவு அடுத்த ஸ்லைடில்.)')}
      visual={
        <div data-fill className="relative h-[58vh] min-h-80 overflow-hidden rounded-2xl border border-space-700 bg-space-950">
          <ErrorBoundary fallback={<Loading text={t('3D view unavailable: this browser does not support WebGL.', 'முப்பரிமாணக் காட்சி இல்லை: இந்த உலாவி WebGL-ஐ ஆதரிக்கவில்லை.')} />}>
            <Suspense fallback={<Loading text={t('Loading the Solar System…', 'சூரியக் குடும்பம் வருகிறது…')} />}>
              <OrreryScene speed={speed} selected={selected} onSelect={setSelected} showLabels={labels === 'on'} showOrbits={orbits === 'on'} />
            </Suspense>
          </ErrorBoundary>
        </div>
      }
      panel={
        <>
          <AnimatePresence mode="wait">
            <motion.div key={planet?.id ?? 'none'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
              <Panel>
                {planet ? (
                  <>
                    <div className="flex items-center gap-3">
                      <span className="h-8 w-8 rounded-full" style={{ background: planet.color, boxShadow: `0 0 16px ${planet.color}` }} />
                      <div>
                        <h2 className="text-2xl font-bold">{t(...planet.name)}</h2>
                        <div className="text-sm text-dim">{t(...planet.kind)}</div>
                      </div>
                    </div>
                    <p className="mt-3 text-dim">{t(...planet.fact)}</p>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <Stat label={t('Year', 'ஆண்டு')} value={t(...formatPeriod(planet.periodDays))} />
                      <Stat label={t('Day (one spin)', 'ஒரு சுழற்சி')} value={t(...planet.spin)} />
                      <Stat label={t('Moons', 'நிலாக்கள்')} value={planet.moons} />
                      <Stat label={t('Average temp.', 'சராசரி வெப்பம்')} value={`${planet.tempC} °C`} />
                    </div>
                  </>
                ) : (
                  <p className="text-dim">{t('Click any planet to see its fact card.', 'ஒரு கோளைக் கிளிக் செய்து அதன் விவரங்களைப் பாருங்கள்.')}</p>
                )}
              </Panel>
            </motion.div>
          </AnimatePresence>
          <Panel className="space-y-4">
            <Slider label={t('Speed', 'வேகம்')} value={speed} min={0} max={200} step={5} onChange={setSpeed} display={speed === 0 ? t('Paused', 'நின்றுள்ளது') : t(`${speed} days / second`, `வினாடிக்கு ${speed} நாட்கள்`)} accent="var(--color-sun)" />
            <div className="grid grid-cols-2 gap-3">
              <Segmented label={t('Labels', 'பெயர்கள்')} value={labels} onChange={setLabels} options={[{ value: 'on', label: t('On', 'காட்டு') }, { value: 'off', label: t('Off', 'மறை') }]} />
              <Segmented label={t('Orbits', 'பாதைகள்')} value={orbits} onChange={setOrbits} options={[{ value: 'on', label: t('On', 'காட்டு') }, { value: 'off', label: t('Off', 'மறை') }]} />
            </div>
          </Panel>
          <Advanced title={t("Kepler's third law", 'கெப்ளரின் மூன்றாம் விதி')}>
            <p>
              {t('The further out a planet is, the slower it moves and the longer its year: T² ∝ a³ (T in years, a in AU).', 'சூரியனிலிருந்து விலக விலக, கோள் மெதுவாக நகர்கிறது; அதன் ஆண்டும் நீள்கிறது: T² ∝ a³ (T ஆண்டுகளில், a AU-இல்).')}
            </p>
            {planet && (
              <p className="mt-2 font-mono text-star">
                {t(...planet.name)}: a³ = {planet.au.toFixed(2)}³ = {(planet.au ** 3).toFixed(2)} → T = √{(planet.au ** 3).toFixed(2)} ≈ {(planet.au ** 1.5).toFixed(2)} {t('years', 'ஆண்டுகள்')}
              </p>
            )}
          </Advanced>
        </>
      }
    />
  )
}
