import { useState } from 'react'
import { Callout, DemoSlide, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

type Mission = { year: number; name: string; who: string; color: string; text: string }

const AGENCY_COLOR: Record<string, string> = {
  USSR: '#f87171',
  NASA: '#60a5fa',
  ISRO: '#fb923c',
  'NASA / ESA': '#60a5fa',
  'NASA / ESA / CSA': '#60a5fa',
  International: '#a78bfa',
  'USSR / ISRO': '#fb923c',
}

const MISSIONS: Mission[] = [
  { year: 1957, name: 'Sputnik 1', who: 'USSR', text: 'The first artificial satellite. A 58 cm metal ball that beeped radio signals as it circled Earth every 96 minutes. The Space Age begins.' },
  { year: 1961, name: 'Yuri Gagarin', who: 'USSR', text: 'Aboard Vostok 1, Gagarin becomes the first human in space, orbiting Earth once in 108 minutes.' },
  { year: 1969, name: 'Apollo 11', who: 'NASA', text: 'Neil Armstrong and Buzz Aldrin walk on the Moon. In total, 12 astronauts walked on the Moon between 1969 and 1972.' },
  { year: 1975, name: 'Aryabhata', who: 'USSR / ISRO', text: 'India’s first satellite, built by ISRO and launched on a Soviet rocket. Named after the 5th-century Indian astronomer.' },
  { year: 1977, name: 'Voyager 1 & 2', who: 'NASA', text: 'Twin probes that toured Jupiter, Saturn, Uranus and Neptune. Voyager 1 is now in interstellar space, the farthest human-made object.' },
  { year: 1984, name: 'Rakesh Sharma', who: 'USSR / ISRO', text: 'The first Indian in space, aboard Soyuz T-11. Asked how India looked from space, he replied “Saare Jahan Se Achha”.' },
  { year: 1990, name: 'Hubble Space Telescope', who: 'NASA / ESA', text: 'A telescope above the blurring atmosphere. It helped pin down the age of the Universe and discover dark energy.' },
  { year: 2000, name: 'ISS crewed', who: 'International', text: 'Since November 2000, people have lived on the International Space Station without a break.' },
  { year: 2008, name: 'Chandrayaan-1', who: 'ISRO', text: 'India’s first Moon mission. Its instruments helped find water molecules on the lunar surface.' },
  { year: 2012, name: 'Curiosity', who: 'NASA', text: 'A car-sized rover lands on Mars and finds that Gale Crater once held a lake that could have supported microbes.' },
  { year: 2014, name: 'Mangalyaan', who: 'ISRO', text: 'The Mars Orbiter Mission reaches Mars on its first attempt (launched 2013, arrived 2014), at a cost lower than many films.' },
  { year: 2015, name: 'New Horizons at Pluto', who: 'NASA', text: 'The first close-up of Pluto, revealing a giant heart-shaped plain of nitrogen ice.' },
  { year: 2021, name: 'Perseverance', who: 'NASA', text: 'A rover collecting Martian rock samples. Its helicopter, Ingenuity, made the first powered flight on another planet.' },
  { year: 2021.9, name: 'James Webb Space Telescope', who: 'NASA / ESA / CSA', text: 'Launched on 25 December 2021. Its infrared eye sees some of the first galaxies ever formed.' },
  { year: 2022.8, name: 'Artemis I', who: 'NASA', text: 'An uncrewed Orion capsule flies around the Moon and back: a test for returning humans to the Moon.' },
  { year: 2023.6, name: 'Chandrayaan-3', who: 'ISRO', text: 'Vikram lands near the Moon’s south pole on 23 August 2023: India becomes the 4th country to soft-land on the Moon, and the first near its south pole.' },
  { year: 2024, name: 'Aditya-L1', who: 'ISRO', text: 'India’s first solar observatory. It reached its watch-point (Lagrange point L1), 1.5 million km sunward, in January 2024.' },
].map((m) => ({ ...m, color: AGENCY_COLOR[m.who] ?? '#fff' }))

const Y0 = 1953
const Y1 = 2028
const xOf = (y: number) => 20 + ((y - Y0) / (Y1 - Y0)) * 600

/** Where a mission's marker sits: alternately above and below the line. */
function spot(year: number, i: number) {
  const level = Math.floor(i / 2) % 2
  return { x: xOf(year), y: i % 2 === 0 ? 80 - level * 34 : 158 + level * 34 }
}

const VIEW = [0, 0, 640, 230] as const

export function MissionsSlide() {
  const [idx, setIdx] = useState(0)
  const m = MISSIONS[idx]

  const items: Item[] = [
    { k: 'rod', from: [10, 115], to: [630, 115], r: 3, color: '#4a5499' },
    ...MISSIONS.flatMap((mm, i): Item[] => {
      const { x, y } = spot(mm.year, i)
      const active = i === idx
      return [
        { k: 'rod', from: [x, 115], to: [x, y], r: active ? 1.8 : 0.8, color: mm.color },
        active ? { k: 'gem', x, y, r: 15, z: 12, color: mm.color } : { k: 'ball', x, y, r: 7.5, color: mm.color },
      ]
    }),
  ]

  return (
    <DemoSlide
      fact="missions"
      kicker="Space exploration · 1"
      title="Journey into space"
      lead={<>In under 70 years, we went from a beeping metal ball to robots on Mars and telescopes a million kilometres away. Click a mission on the timeline.</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-3">
          <Stage3D viewBox={VIEW} label="Timeline of space missions" items={items} className="w-full">
            {(flat) => (<>
            {flat && <line x1={10} y1={115} x2={630} y2={115} stroke="var(--color-space-600)" strokeWidth={3} />}
            {[1960, 1970, 1980, 1990, 2000, 2010, 2020].map((y) => (
              <g key={y}>
                <line x1={xOf(y)} y1={108} x2={xOf(y)} y2={122} stroke="var(--color-space-600)" strokeWidth={2} />
                <text x={xOf(y)} y={138} fill="var(--color-dim)" fontSize={14} textAnchor="middle">{y}</text>
              </g>
            ))}
            {MISSIONS.map((mm, i) => {
              const { x, y } = spot(mm.year, i)
              const active = i === idx
              return (
                <g key={mm.name} className="cursor-pointer" onClick={() => setIdx(i)}>
                  {flat && <line x1={x} y1={115} x2={x} y2={y} stroke={mm.color} strokeOpacity={active ? 1 : 0.4} />}
                  {flat && <circle cx={x} cy={115} r={active ? 7 : 4} fill={mm.color} />}
                  {flat && <circle cx={x} cy={y} r={active ? 10 : 6} fill={active ? mm.color : '#03040b'} stroke={mm.color} strokeWidth={2} />}
                  <circle cx={x} cy={y} r={16} fill="transparent" />
                  <title>{`${Math.floor(mm.year)} · ${mm.name}`}</title>
                </g>
              )
            })}
            </>)}
          </Stage3D>
          <div className="mt-3 flex items-center justify-between gap-3">
            <button type="button" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)} className="rounded-full border border-space-600 px-4 py-1.5 text-sm text-dim hover:text-star disabled:opacity-30">← Earlier</button>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-dim">
              {[['USSR', '#f87171'], ['NASA & partners', '#60a5fa'], ['ISRO', '#fb923c'], ['International', '#a78bfa']].map(([n, c]) => (
                <span key={n} className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: c }} />{n}</span>
              ))}
            </div>
            <button type="button" disabled={idx === MISSIONS.length - 1} onClick={() => setIdx((i) => i + 1)} className="rounded-full border border-space-600 px-4 py-1.5 text-sm text-dim hover:text-star disabled:opacity-30">Later →</button>
          </div>
        </div>
      }
      panel={
        <>
          <Callout color={m.color}>{Math.floor(m.year)} · {m.name}</Callout>
          <Panel>
            <div className="mb-1 text-xs font-semibold tracking-wider text-dim uppercase">{m.who}</div>
            <p className="text-lg leading-relaxed">{m.text}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">Question for the class: which mission would you have wanted to fly on, and why?</p></Panel>
          </BasicOnly>
          <Advanced title="Why it is hard">
            <p>Reaching orbit needs about 7.8 km/s sideways, plus ~1.5 km/s to fight gravity and air drag. The Moon needs another ~3 km/s, and landing softly needs more. Missions like Mangalyaan save fuel by slingshotting out from Earth over several orbits and launching when Mars is well placed, a window that comes only every 26 months.</p>
          </Advanced>
        </>
      }
    />
  )
}
