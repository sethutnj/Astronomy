import { useState } from 'react'
import { PlayButton, Segmented } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import { Stage3D } from '../../components/lowpoly/Stage3D'
import { seeded } from '../stars/physics'
import { GalaxyArt } from './GalaxyArt'

const PX_PER_LY = 250 / 50_000 // galaxy radius ≈ 50,000 ly → 250 px
const SUN_LY = 26_000
const GALACTIC_YEAR_MYR = 230

const VIEW = [-345, -264, 690, 528] as const

const GLOBULARS = (() => {
  const rnd = seeded(5)
  return Array.from({ length: 22 }, () => ({ x: (rnd() - 0.5) * 420, y: (rnd() - 0.5) * 300 }))
})()

export function MilkyWaySlide() {
  const [view, setView] = useState<'top' | 'side'>('top')
  const [myr, setMyr] = useState(0)
  const [playing, setPlaying] = useState(false)
  usePlayLoop(playing, (dt) => setMyr((m) => m + dt * 30))

  const angle = (myr / GALACTIC_YEAR_MYR) * Math.PI * 2
  const sunR = SUN_LY * PX_PER_LY
  const sun = { x: sunR * Math.cos(-angle + Math.PI * 0.75), y: sunR * Math.sin(-angle + Math.PI * 0.75) }

  return (
    <DemoSlide
      kicker="Galaxies · 1"
      title="The Milky Way: our home galaxy"
      lead={<>On a dark night you can see a faint band of light across the sky: that is our <Term id="galaxy">galaxy</Term> seen from inside. We live in a flat, spiral disk of hundreds of billions of stars, about halfway out from the centre.</>}
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={62}
          className="w-full rounded-2xl border border-space-700 bg-[#03040b]"
          // The whole disk turns together, roughly as the stars do
          items={[view === 'top' ? { k: 'galaxy', type: 'MilkyWay', x: 0, y: 0, r: 250, pitch: 90, turn: (angle * 180) / Math.PI } : { k: 'galaxy', type: 'MilkyWaySide', x: 0, y: 0, r: 250, turn: 0 }]}
          label={view === 'top' ? 'The Milky Way seen from above, with the Sun marked' : 'The Milky Way seen edge-on: a thin disk, central bulge and halo'}
        >
          {(flat) => (<>
          <defs>
            <radialGradient id="mw-core">
              <stop offset="0%" stopColor="#fff4d6" stopOpacity={1} />
              <stop offset="40%" stopColor="#ffcf8a" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#ffcf8a" stopOpacity={0} />
            </radialGradient>
          </defs>
          {view === 'top' ? (
            <>
              {flat && <g transform="scale(5.4)"><GalaxyArt type="SBb" /></g>}
              <circle r={sunR} fill="none" stroke="#fbbf24" strokeOpacity={0.35} strokeDasharray="4 6" />
              <circle cx={sun.x} cy={sun.y} r={6} fill="#fbbf24" stroke="#fff" strokeWidth={2} />
              <text x={sun.x + 10} y={sun.y - 10} fill="#fde68a" fontSize={18} fontWeight={700} stroke="#03040b" strokeWidth={4} paintOrder="stroke">You are here</text>
              <text x={0} y={-48} fill="#fff" fontSize={18} textAnchor="middle" stroke="#03040b" strokeWidth={4} paintOrder="stroke">Centre: black hole Sgr A*</text>
              <line x1={-315} y1={245} x2={-215} y2={245} stroke="var(--color-dim)" />
              <text x={-315} y={236} fill="var(--color-dim)" fontSize={18}>20,000 light-years</text>
            </>
          ) : (
            <>
              <ellipse rx={235} ry={180} fill="none" stroke="#8b7cf6" strokeOpacity={0.4} strokeDasharray="6 8" />
              <text x={0} y={-188} fill="#c4b5fd" fontSize={18} textAnchor="middle">Halo: old stars, globular clusters, dark matter</text>
              {GLOBULARS.map((g, i) => (
                <circle key={i} cx={g.x} cy={g.y} r={2.5} fill="#fde68a" opacity={0.8} />
              ))}
              {flat && <ellipse rx={250} ry={7} fill="#cfe0ff" opacity={0.55} />}
              {flat && <ellipse rx={250} ry={3} fill="#3a2a22" opacity={0.7} />}
              {flat && <ellipse rx={55} ry={32} fill="url(#mw-core)" />}
              <circle cx={-sunR} cy={0} r={5} fill="#fbbf24" stroke="#fff" strokeWidth={2} />
              <text x={-sunR} y={-14} fill="#fde68a" fontSize={18} fontWeight={700} textAnchor="middle">Sun</text>
              <text x={160} y={42} fill="var(--color-dim)" fontSize={18} textAnchor="middle">Disk only ~1,000 ly thick</text>
              <text x={0} y={70} fill="var(--color-dim)" fontSize={18} textAnchor="middle">Bulge</text>
            </>
          )}
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Segmented label="View" value={view} onChange={setView} options={[{ value: 'top', label: 'From above' }, { value: 'side', label: 'Edge-on' }]} />
            {view === 'top' && (
              <div className="flex items-center justify-between">
                <Stat label="Time" value={`${Math.round(myr)} million years`} hint={`${(myr / GALACTIC_YEAR_MYR).toFixed(2)} galactic years`} />
                <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
              </div>
            )}
          </Panel>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label="Width" value="~100,000 ly" />
            <Stat label="Stars" value="100–400 billion" />
            <Stat label="Sun to centre" value="~26,000 ly" />
            <Stat label="One lap of the Sun" value="~230 million yrs" hint="at ~230 km/s" />
          </Panel>
          <BasicOnly>
            <p className="text-dim">Since the Sun formed it has gone round the galaxy only about 20 times. Last time we were here, the first dinosaurs were appearing.</p>
          </BasicOnly>
          <Advanced title="Weighing the galaxy">
            <p>Stars near the centre orbit a black hole of about 4 million Suns (Sagittarius A*, imaged in 2022). The Sun's orbital speed tells us the mass inside its orbit; stars further out move too fast for the visible mass alone: evidence for dark matter.</p>
          </Advanced>
        </>
      }
    />
  )
}
