import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/motion'
import { useState } from 'react'
import { Slider } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { StageArt, type StageKind } from './StageArt'
import { stageItems } from './stageItems'
import { Stage3D } from '../../components/lowpoly/Stage3D'

type Stage = { name: string; kind: StageKind; color?: string; size?: number; time: string; text: string }

const NEBULA: Stage = {
  name: 'Nebula', kind: 'nebula', time: 'millions of years',
  text: 'A huge cloud of gas (mostly hydrogen) and dust. Gravity pulls a clump of it together.',
}
const PROTOSTAR: Stage = {
  name: 'Protostar', kind: 'protostar', time: '~100,000 years to millions of years',
  text: 'The collapsing clump heats up. When its core reaches about 10 million °C, nuclear fusion switches on and a star is born.',
}

type Path = { label: string; range: string; stages: Stage[] }

function pathFor(mass: number): Path {
  if (mass < 0.5)
    return {
      label: 'Red dwarf', range: 'less than 0.5 × the Sun',
      stages: [
        NEBULA, PROTOSTAR,
        { name: 'Red dwarf', kind: 'star', color: '#ff7a45', size: 0.8, time: 'up to trillions of years', text: 'Small and cool, it burns its fuel very slowly. The Universe is not yet old enough for any red dwarf to have died!' },
        { name: 'White dwarf', kind: 'white-dwarf', color: '#cfe0ff', time: 'fades over trillions of years', text: 'Eventually it will shrink into a white dwarf: a hot, Earth-sized leftover core that slowly cools.' },
      ],
    }
  if (mass < 8)
    return {
      label: 'Sun-like star', range: '0.5 to 8 × the Sun',
      stages: [
        NEBULA, PROTOSTAR,
        { name: 'Main sequence', kind: 'star', color: '#ffd27a', size: 1.2, time: '~10 billion years for the Sun', text: 'A stable star fusing hydrogen into helium in its core. The Sun is here now, about halfway through.' },
        { name: 'Red giant', kind: 'giant', color: '#ff6a3d', size: 2.6, time: '~1 billion years', text: 'The core runs out of hydrogen. The star swells hundreds of times wider and cools to red. The Sun may swallow Mercury and Venus.' },
        { name: 'Planetary nebula', kind: 'planetary-nebula', time: '~10,000 years', text: 'The outer layers drift away into a glowing shell of gas. (Nothing to do with planets: early telescopes made them look like planets.)' },
        { name: 'White dwarf', kind: 'white-dwarf', color: '#cfe0ff', time: 'billions of years, slowly cooling', text: 'The exposed core: about the size of Earth but as heavy as the Sun. A teaspoon would weigh tonnes.' },
      ],
    }
  const end: Stage =
    mass < 25
      ? { name: 'Neutron star', kind: 'neutron-star', color: '#93c5fd', time: 'billions of years', text: 'The collapsed core: heavier than the Sun but only ~20 km across. Some spin hundreds of times a second and are seen as pulsars.' }
      : { name: 'Black hole', kind: 'black-hole', time: 'practically forever', text: 'The core collapses so completely that not even light can escape its gravity.' }
  return {
    label: mass < 25 ? 'Massive star' : 'Very massive star', range: mass < 25 ? '8 to 25 × the Sun' : 'more than 25 × the Sun',
    stages: [
      NEBULA, PROTOSTAR,
      { name: 'Main sequence', kind: 'star', color: '#9bb8ff', size: 1.6, time: 'only a few million years', text: 'Big, hot and blue. It burns its fuel extremely fast.' },
      { name: 'Red supergiant', kind: 'giant', color: '#ff5a36', size: 3, time: '~1 million years', text: 'It swells into one of the largest stars, like Betelgeuse. Its core fuses heavier and heavier elements, up to iron.' },
      { name: 'Supernova', kind: 'supernova', color: '#fff3b0', time: 'seconds to explode, shines for months', text: 'Iron fusion gives no energy, so the core collapses and the star explodes, briefly outshining its whole galaxy. Elements like gold are made here.' },
      end,
    ],
  }
}

/** Main-sequence lifetime in years, t ≈ 10¹⁰ × M^−2.5 */
const lifetime = (m: number) => 1e10 * Math.pow(m, -2.5)
const fmtYears = (y: number) =>
  y >= 1e12 ? `${(y / 1e12).toFixed(1)} trillion years` : y >= 1e9 ? `${(y / 1e9).toFixed(1)} billion years` : `${(y / 1e6).toFixed(y < 1e7 ? 1 : 0)} million years`

const toSlider = (m: number) => (Math.log(m / 0.1) / Math.log(400)) * 1000
const fromSlider = (v: number) => 0.1 * Math.pow(400, v / 1000)

const VIEW = [0, 0, 200, 200] as const

export function LifeCycleSlide() {
  const [mass, setMass] = useState(1)
  const [step, setStep] = useState(2)
  const path = pathFor(mass)
  const index = Math.min(step, path.stages.length - 1)
  const stage = path.stages[index]

  return (
    <DemoSlide
      fact="life-cycle"
      kicker="Stars · 2"
      title="The life of a star"
      lead={<>Every star is born in a cloud of gas. How it lives and dies depends on one thing: its <strong className="text-star">mass</strong>.</>}
      visual={
        <div data-whole className="rounded-2xl border border-space-700 bg-space-950/60 p-4">
          <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
            <div className="aspect-square max-h-[38vh] w-full justify-self-center">
              {/* Stages are stepped through quickly: the new one appears at once, no waiting for the old to leave. */}
              <motion.div key={`${path.label}-${stage.name}`} className="h-full w-full" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
                <Stage3D viewBox={VIEW} maxVh={38} label={stage.name} items={stageItems(stage.kind, stage.color, stage.size)} className="h-full w-full">
                  {(flat) => flat && <StageArt kind={stage.kind} color={stage.color} size={stage.size} />}
                </Stage3D>
              </motion.div>
            </div>
            <div aria-live="polite">
              <div className="text-sm text-dim">Stage {index + 1} of {path.stages.length}</div>
              <h2 className="mt-1 text-3xl font-bold">{stage.name}</h2>
              <p className="mt-3 text-lg leading-relaxed text-dim">{stage.text}</p>
              <p className="mt-3 text-sm text-dim">Lasts: <span className="text-star">{stage.time}</span></p>
            </div>
          </div>
          <ol className="mt-4 flex flex-wrap items-center gap-1">
            {path.stages.map((s, i) => (
              <li key={s.name} className="flex items-center gap-1">
                {i > 0 && <span className="text-space-600" aria-hidden="true">→</span>}
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  aria-current={i === index ? 'step' : undefined}
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-sm transition-[color,background-color,border-color,scale] duration-150 ease-snappy ${i === index ? 'border-star bg-space-700 text-star' : 'border-space-700 text-dim hover:text-star'}`}
                >
                  <span className="h-6 w-6"><StageArt kind={s.kind} color={s.color} size={s.size} /></span>
                  {s.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Slider label="Mass of the star" value={toSlider(mass)} min={0} max={1000} onChange={(v) => setMass(fromSlider(v))} display={`${mass < 1 ? mass.toFixed(2) : mass.toFixed(1)} × Sun`} accent="var(--color-sun)" />
            <div className="grid grid-cols-4 gap-1.5">
              {[0.2, 1, 12, 40].map((m) => (
                <button key={m} type="button" onClick={() => setMass(m)} className={`rounded-lg border py-1.5 text-xs ${pathFor(m).label === path.label ? 'border-star text-star' : 'border-space-700 text-dim hover:text-star'}`}>
                  {pathFor(m).label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setStep(Math.max(0, index - 1))} disabled={index === 0} className="flex-1 rounded-lg border border-space-600 py-1.5 text-sm text-dim enabled:hover:text-star disabled:opacity-30">← Earlier</button>
              <button type="button" onClick={() => setStep(Math.min(path.stages.length - 1, index + 1))} disabled={index === path.stages.length - 1} className="flex-1 rounded-lg border border-space-600 py-1.5 text-sm text-dim enabled:hover:text-star disabled:opacity-30">Later →</button>
            </div>
          </Panel>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label="Type" value={path.label} hint={path.range} />
            <Stat label="Ends as" value={path.stages[path.stages.length - 1].name} />
          </Panel>
          <Advanced title="Heavier stars die younger">
            <p>
              <Term id="nuclear-fusion" /> rate climbs steeply with mass, so main-sequence lifetime is roughly t ≈ 10¹⁰ years × (M/M☉)<sup>−2.5</sup>.
            </p>
            <p className="mt-2 font-mono text-star">
              M = {mass < 1 ? mass.toFixed(2) : mass.toFixed(1)} M☉ → t ≈ {fmtYears(lifetime(mass))}
            </p>
            <p className="mt-2">The dividing lines (8 and ~25 solar masses) are approximate and still researched.</p>
          </Advanced>
        </>
      }
    />
  )
}
