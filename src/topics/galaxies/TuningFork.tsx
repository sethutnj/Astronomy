import { useState } from 'react'
import { Segmented } from '../../components/Controls'
import { Callout, DemoSlide, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { GalaxyArt, type GalaxyType } from './GalaxyArt'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const INFO: Record<GalaxyType, { family: string; text: string; example: string }> = {
  E0: { family: 'Elliptical', text: 'A round ball of old, red-yellow stars. Little gas, so few new stars are born.', example: 'M87, home of the first black hole ever imaged' },
  E3: { family: 'Elliptical', text: 'Slightly squashed elliptical. The number says how flat it looks: 0 round, 7 very flat.', example: 'M49 in Virgo (about E2–E4)' },
  E7: { family: 'Elliptical', text: 'The flattest ellipticals look like cigars.', example: 'NGC 3115 (borderline, often called S0)' },
  S0: { family: 'Lenticular', text: 'Lens-shaped: a disk and bulge but no spiral arms. Halfway between ellipticals and spirals.', example: 'The Spindle Galaxy (NGC 5866)' },
  Sa: { family: 'Spiral', text: 'Big bright bulge, tightly wound smooth arms.', example: 'The Sombrero Galaxy (M104)' },
  Sb: { family: 'Spiral', text: 'Medium bulge and moderately wound arms.', example: 'Andromeda Galaxy (M31), our big neighbour' },
  Sc: { family: 'Spiral', text: 'Small bulge, loose, clumpy arms full of gas and young blue stars.', example: 'The Whirlpool Galaxy (M51)' },
  SBa: { family: 'Barred spiral', text: 'A bar of stars crosses the centre; arms start from its ends. Tightly wound.', example: 'NGC 4314' },
  SBb: { family: 'Barred spiral', text: 'About two-thirds of spiral galaxies have a bar, including our own.', example: 'The Milky Way (about SBbc) and NGC 1300' },
  SBc: { family: 'Barred spiral', text: 'Small bulge, strong bar, loose arms.', example: 'NGC 1073' },
  Irr: { family: 'Irregular', text: 'No clear shape, often pulled about by a bigger neighbour. Lots of gas and star birth.', example: 'The Large and Small Magellanic Clouds' },
}

// Positions on the fork diagram
const POS: Record<GalaxyType, [number, number]> = {
  E0: [55, 195], E3: [150, 195], E7: [245, 195], S0: [340, 195],
  Sa: [470, 75], Sb: [575, 75], Sc: [680, 75],
  SBa: [470, 315], SBb: [575, 315], SBc: [680, 315],
  Irr: [640, 195],
}

const FORK_VIEW = [0, 0, 740, 400] as const
const QUIZ_VIEW = [-60, -60, 120, 120] as const
const FORK_ITEMS = (Object.keys(POS) as GalaxyType[]).map((type): Item => ({ k: 'galaxy', type, x: POS[type][0], y: POS[type][1], r: 37 }))

const FAMILIES = ['Elliptical', 'Lenticular', 'Spiral', 'Barred spiral', 'Irregular'] as const
const QUIZ: GalaxyType[] = ['Sb', 'E3', 'SBc', 'Irr', 'S0', 'Sc', 'E7', 'SBa']

export function TuningForkSlide() {
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore')
  const [selected, setSelected] = useState<GalaxyType>('Sb')
  const [q, setQ] = useState(0)
  const [answer, setAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)

  const quizType = QUIZ[q % QUIZ.length]
  const right = answer === INFO[quizType].family

  return (
    <DemoSlide
      fact="tuning-fork"
      kicker="Galaxies · 2"
      title="Galaxy shapes: Hubble's tuning fork"
      lead="In 1926 Edwin Hubble sorted galaxies by shape into a diagram like a tuning fork: smooth ellipticals on the handle, then spirals with and without a central bar on the two prongs."
      visual={
        mode === 'explore' ? (
          <Stage3D
            viewBox={FORK_VIEW}
            className="w-full rounded-2xl border border-space-700 bg-[#03040b]"
            label="Hubble tuning fork diagram of galaxy types"
            items={FORK_ITEMS}
            under={
              <>
            <path d="M 55 195 L 340 195 M 340 195 Q 385 195 410 75 L 700 75 M 340 195 Q 385 195 410 315 L 700 315" stroke="var(--color-space-700)" strokeWidth={4} fill="none" />
                {(Object.keys(POS) as GalaxyType[]).map((t) => (
                  <circle key={t} cx={POS[t][0]} cy={POS[t][1]} r={41} fill={t === selected ? '#1d1b45' : '#05060f'} stroke={t === selected ? '#8b7cf6' : 'transparent'} strokeWidth={2} />
                ))}
              </>
            }
          >
            {(flat) => (<>
            <text x={150} y={284} fill="var(--color-dim)" fontSize={17} textAnchor="middle">Ellipticals</text>
            <text x={575} y={18} fill="var(--color-dim)" fontSize={17} textAnchor="middle">Spirals</text>
            <text x={575} y={393} fill="var(--color-dim)" fontSize={17} textAnchor="middle">Barred spirals</text>
            <text x={640} y={276} fill="var(--color-dim)" fontSize={17} textAnchor="middle">(not on the fork)</text>
            {(Object.keys(POS) as GalaxyType[]).map((t) => {
              const [x, y] = POS[t]
              const active = t === selected
              return (
                <g key={t} transform={`translate(${x} ${y})`} className="cursor-pointer" onClick={() => setSelected(t)}>
                  <circle r={41} fill="transparent" />
                  {flat && <g transform="scale(0.76)"><GalaxyArt type={t} /></g>}
                  <text y={57} fill={active ? '#fff' : 'var(--color-dim)'} fontSize={17} fontWeight={600} textAnchor="middle">{t}</text>
                  <title>{INFO[t].family} {t}</title>
                </g>
              )
            })}
            </>)}
          </Stage3D>
        ) : (
          <div className="grid place-items-center rounded-2xl border border-space-700 bg-[#03040b] p-6">
            <Stage3D viewBox={QUIZ_VIEW} maxVh={44} className="w-full" label="A mystery galaxy to classify" items={[{ k: 'galaxy', type: quizType, x: 0, y: 0, r: 50 }]}>
              {(flat) => flat && <GalaxyArt type={quizType} />}
            </Stage3D>
            <p className="mt-2 text-lg">What kind of galaxy is this?</p>
          </div>
        )
      }
      panel={
        <>
          <Panel className="space-y-3">
            <Segmented label="Mode" value={mode} onChange={(v) => { setMode(v); setAnswer(null) }} options={[{ value: 'explore', label: 'Explore' }, { value: 'quiz', label: 'Sort the galaxy' }]} />
            {mode === 'quiz' && (
              <div className="grid grid-cols-2 gap-1.5">
                {FAMILIES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    disabled={answer !== null}
                    onClick={() => { setAnswer(f); if (f === INFO[quizType].family) setScore((s) => s + 1) }}
                    className={`rounded-lg border py-2 text-sm ${answer === f ? (right ? 'border-aurora text-aurora' : 'border-[#fb923c] text-[#fb923c]') : 'border-space-700 text-dim enabled:hover:text-star'}`}
                  >
                    {f}
                  </button>
                ))}
                <button type="button" onClick={() => { setQ((x) => x + 1); setAnswer(null) }} className="rounded-lg bg-sun py-2 text-sm font-semibold text-space-950">Next galaxy →</button>
              </div>
            )}
          </Panel>
          {mode === 'explore' ? (
            <Panel>
              <div className="text-sm text-sun">{INFO[selected].family}</div>
              <h2 className="text-2xl font-bold">Type {selected}</h2>
              <p className="mt-2 text-dim">{INFO[selected].text}</p>
              <p className="mt-2 text-dim"><strong className="text-star">Example: </strong>{INFO[selected].example}</p>
            </Panel>
          ) : (
            answer && (
              <Callout color={right ? 'var(--color-aurora)' : '#fb923c'}>
                {right ? 'Correct!' : `Not quite: it's ${INFO[quizType].family.toLowerCase()} (${quizType}).`} Score {score} / {q + 1}
              </Callout>
            )
          )}
          <BasicOnly>
            <p className="text-dim">Hubble's diagram is a way of sorting shapes, not a life story: galaxies don't simply move along it as they age.</p>
          </BasicOnly>
          <Advanced title="Colour tells age">
            <p>Ellipticals are red and “dead”: mostly old stars, little gas. Spiral arms glow blue from young, hot, short-lived stars forming in gas clouds.</p>
            <p className="mt-2">Big ellipticals often form when spirals merge, which is next on our tour.</p>
          </Advanced>
        </>
      }
    />
  )
}
