import { useState } from 'react'
import { PlayButton, Segmented, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { usePlayLoop } from '../../hooks/usePlayLoop'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const STRUCTURE = 0.1 // tanks + engines, as a fraction of each stage's mass
const TARGETS = [
  { name: 'Orbit', dv: 9.4, color: '#60a5fa' },
  { name: 'Towards the Moon', dv: 12.5, color: '#d1d5db' },
]
const DV_MAX = 15
const STAGE_COLORS = ['#94a3b8', '#cbd5e1', '#e2e8f0']

type Stages = '1' | '2' | '3'

/** Δv of each stage, for equal-mass stages, using Tsiolkovsky's rocket equation. */
function stageDv(n: number, payload: number, ve: number) {
  const stageMass = (1 - payload) / n
  const fuel = stageMass * (1 - STRUCTURE)
  const out: number[] = []
  for (let i = 0; i < n; i++) {
    const m0 = payload + stageMass * (n - i)
    out.push(ve * Math.log(m0 / (m0 - fuel)))
  }
  return out
}

const VIEW = [0, 0, 640, 330] as const

export function RocketSlide() {
  const [stages, setStages] = useState<Stages>('1')
  const [ve, setVe] = useState(3)
  const [payloadPct, setPayloadPct] = useState(4)
  const [progress, setProgress] = useState(0) // 0..n, in stages burned
  const [playing, setPlaying] = useState(false)

  const n = Number(stages)
  const dvs = stageDv(n, payloadPct / 100, ve)
  const total = dvs.reduce((a, b) => a + b, 0)
  usePlayLoop(playing, (dt) => {
    const p = Math.min(n, progress + dt * 0.6)
    setProgress(p)
    if (p >= n) setPlaying(false)
  })
  const reset = () => { setPlaying(false); setProgress(0) }
  const done = Math.floor(progress)
  const achieved = dvs.slice(0, done).reduce((a, b) => a + b, 0) + (done < n ? dvs[done] * (progress - done) : 0)
  const reached = [...TARGETS].reverse().find((t) => total >= t.dv)

  // Rocket drawing: payload on top, stage n-1 below it … stage 0 at the bottom
  const rocketH = 260
  const stageH = ((1 - payloadPct / 100) / n) * rocketH
  const payloadH = Math.max(14, (payloadPct / 100) * rocketH)
  const lift = (achieved / DV_MAX) * 60
  const dvX = (dv: number) => 230 + (dv / DV_MAX) * 390

  const items: Item[] = [
    ...Array.from({ length: n }, (_, i): Item[] => {
      const burned = i < done ? 1 : i === done ? progress - done : 0
      if (burned >= 1) return []
      const top = 30 + payloadH + (n - 1 - i) * stageH - lift
      const used = (stageH - 3) * burned
      // Empty tank above, the fuel that is left below it
      return [
        { k: 'drum', x: 105, y: top, r: 34, h: used, color: STAGE_COLORS[i] },
        { k: 'drum', x: 105, y: top + used, r: 34, h: stageH - 3 - used, color: '#f0924a' },
      ]
    }).flat(),
    { k: 'cone', x: 105, y: 30 + payloadH - lift, r: 35, h: payloadH, color: '#fbbf24' },
    ...(playing && done < n ? [{ k: 'flame', x: 105, y: 30 + payloadH + (n - done) * stageH - lift, r: 23, h: 48 } as const] : []),
  ]

  return (
    <DemoSlide
      kicker="Space exploration · 2"
      title="Why rockets have stages"
      lead={<>A rocket pushes hot gas backwards, and the gas pushes the rocket forwards. Most of a rocket is fuel, and it must carry that fuel's weight too. Can you reach orbit?</>}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#03040b] p-3">
          <Stage3D viewBox={VIEW} label={`${n}-stage rocket reaching ${total.toFixed(1)} km/s`} items={items} className="w-full">
            {(flat) => (<>
            <g transform={`translate(0 ${-lift})`}>
              {Array.from({ length: n }, (_, i) => {
                const yTop = 30 + payloadH + (n - 1 - i) * stageH
                const burned = i < done ? 1 : i === done ? progress - done : 0
                if (burned >= 1) return null
                return (
                  <g key={i}>
                    {flat && <rect x={70} y={yTop} width={70} height={stageH - 2} rx={4} fill={STAGE_COLORS[i]} />}
                    {flat && <rect x={74} y={yTop + 4 + (stageH - 10) * burned} width={62} height={(stageH - 10) * (1 - burned)} rx={2} fill="#f97316" opacity={0.55} />}
                    {stageH > 26 && <text x={105} y={yTop + stageH / 2 + 5} fontSize={16} fill="#0f172a" textAnchor="middle" fontWeight={700}>Stage {i + 1}</text>}
                  </g>
                )
              })}
              {flat && <path d={`M 70 ${30 + payloadH} L 105 30 L 140 ${30 + payloadH} Z`} fill="#fbbf24" />}
              {flat && playing && done < n && (() => {
                const yBottom = 30 + payloadH + (n - done) * stageH
                return <path d={`M 80 ${yBottom} L 105 ${yBottom + 45 + Math.sin(progress * 90) * 8} L 130 ${yBottom} Z`} fill="#fb923c" />
              })()}
            </g>
            <text x={230} y={318} fill="var(--color-dim)" fontSize={16}>orange = fuel</text>
            {/* Δv meter */}
            <text x={230} y={40} fill="var(--color-dim)" fontSize={16}>Speed the rocket can gain (Δv, km/s)</text>
            <rect x={230} y={60} width={390} height={36} rx={8} fill="var(--color-space-800)" />
            <rect x={230} y={60} width={(Math.min(total, DV_MAX) / DV_MAX) * 390} height={36} rx={8} fill="#fb923c" opacity={0.3} />
            <rect x={230} y={60} width={(Math.min(achieved, DV_MAX) / DV_MAX) * 390} height={36} rx={8} fill="#fb923c" />
            {TARGETS.map((t, i) => (
              <g key={t.name}>
                <line x1={dvX(t.dv)} y1={52} x2={dvX(t.dv)} y2={116 + i * 24} stroke={t.color} strokeWidth={2} strokeDasharray="4 3" />
                <text x={dvX(t.dv) - 5} y={112 + i * 24} fill={t.color} fontSize={16} textAnchor="end">{t.name} ({t.dv})</text>
              </g>
            ))}
            {dvs.map((d, i) => (
              <text key={i} x={230} y={190 + i * 24} fill={STAGE_COLORS[i]} fontSize={16}>Stage {i + 1}: +{d.toFixed(2)} km/s</text>
            ))}
            <text x={230} y={190 + n * 24 + 8} fill="#fff" fontSize={19} fontWeight={700}>Total: {total.toFixed(2)} km/s</text>
            </>)}
          </Stage3D>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Segmented<Stages> label="Number of stages" value={stages} onChange={(v) => { setStages(v); reset() }} options={[{ value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }]} />
            <Slider label="Exhaust speed (engine power)" value={ve} min={2.5} max={4.5} step={0.1} onChange={(v) => { setVe(v); reset() }} display={`${ve.toFixed(1)} km/s`} accent="#fb923c" />
            <Slider label="Payload (satellite) share of launch mass" value={payloadPct} min={1} max={10} step={0.5} onChange={(v) => { setPayloadPct(v); reset() }} display={`${payloadPct}%`} accent="#fbbf24" />
            <div className="flex items-center justify-between">
              <Stat label="Total Δv" value={`${total.toFixed(1)} km/s`} />
              <PlayButton playing={playing} onToggle={() => { if (progress >= n) setProgress(0); setPlaying((p) => !p) }} />
            </div>
          </Panel>
          <Callout color={reached ? reached.color : '#f87171'}>{reached ? `Enough for: ${reached.name}!` : 'Not enough: the rocket falls back to Earth'}</Callout>
          <BasicOnly>
            <Panel><p className="text-dim">Dropping empty tanks means the engines no longer push dead weight. That is why every rocket that reaches orbit (PSLV, Falcon 9, Saturn V) uses stages. Try 1 stage, then 3.</p></Panel>
          </BasicOnly>
          <Advanced title="The rocket equation">
            <p><span className="font-mono text-star">Δv = vₑ ln(m₀ / m_f)</span> (Tsiolkovsky, 1903). The logarithm is cruel: doubling Δv needs the mass ratio squared. Here each stage is 90% fuel; stages are equal in mass, which is simple but not optimal. Hydrogen engines reach vₑ ≈ 4.4 km/s; kerosene ≈ 3.0–3.3 km/s.</p>
          </Advanced>
        </>
      }
    />
  )
}
