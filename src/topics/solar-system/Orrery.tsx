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
  const [speed, setSpeed] = useState(30)
  const [selected, setSelected] = useState<string | null>('earth')
  const [labels, setLabels] = useState<'on' | 'off'>('on')
  const [orbits, setOrbits] = useState<'on' | 'off'>('on')
  const planet = PLANETS.find((p) => p.id === selected)

  return (
    <DemoSlide
      kicker="The Solar System · 1"
      title="Our neighbourhood in 3D"
      lead="Eight planets orbit the Sun. Drag to rotate, scroll or pinch to zoom, and click a planet to learn about it. (Sizes and distances are squeezed to fit; the next slide shows the true scale.)"
      visual={
        <div data-fill className="relative h-[58vh] min-h-80 overflow-hidden rounded-2xl border border-space-700 bg-space-950">
          <ErrorBoundary fallback={<Loading text="3D view unavailable: this browser does not support WebGL." />}>
            <Suspense fallback={<Loading text="Loading the Solar System…" />}>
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
                        <h2 className="text-2xl font-bold">{planet.name}</h2>
                        <div className="text-sm text-dim">{planet.kind} planet</div>
                      </div>
                    </div>
                    <p className="mt-3 text-dim">{planet.fact}</p>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <Stat label="Year" value={formatPeriod(planet.periodDays)} />
                      <Stat label="Day (one spin)" value={planet.spin} />
                      <Stat label="Moons" value={planet.moons} />
                      <Stat label="Average temp." value={`${planet.tempC} °C`} />
                    </div>
                  </>
                ) : (
                  <p className="text-dim">Click any planet to see its fact card.</p>
                )}
              </Panel>
            </motion.div>
          </AnimatePresence>
          <Panel className="space-y-4">
            <Slider label="Speed" value={speed} min={0} max={200} step={5} onChange={setSpeed} display={speed === 0 ? 'Paused' : `${speed} days / second`} accent="var(--color-sun)" />
            <div className="grid grid-cols-2 gap-3">
              <Segmented label="Labels" value={labels} onChange={setLabels} options={[{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} />
              <Segmented label="Orbits" value={orbits} onChange={setOrbits} options={[{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} />
            </div>
          </Panel>
          <Advanced title="Kepler's third law">
            <p>
              The further out a planet is, the slower it moves and the longer its year: T² ∝ a³ (T in years, a in AU).
            </p>
            {planet && (
              <p className="mt-2 font-mono text-star">
                {planet.name}: a³ = {planet.au.toFixed(2)}³ = {(planet.au ** 3).toFixed(2)} → T = √{(planet.au ** 3).toFixed(2)} ≈ {(planet.au ** 1.5).toFixed(2)} years
              </p>
            )}
          </Advanced>
        </>
      }
    />
  )
}
