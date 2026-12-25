import { useLang } from '../../hooks/useLang'
import { motion } from 'framer-motion'
import { EASE_OUT } from '../../lib/motion'
import { useMemo, useState } from 'react'
import { Segmented } from '../../components/Controls'
import { DemoSlide, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { seeded } from '../stars/physics'
import { CONSTELLATIONS, starName, type Constellation } from './catalog'

const W = 640
const H = 440
const PAD = 60

/** Flat local map around the constellation; RA increases to the left, as seen in the sky. */
function layout(c: Constellation) {
  const dec0 = c.stars.reduce((s, x) => s + x.dec, 0) / c.stars.length
  const ras = c.stars.map((s) => s.ra)
  // Handle constellations straddling 0h
  const raRef = ras[0]
  const unwrap = (ra: number) => (ra - raRef > 12 ? ra - 24 : raRef - ra > 12 ? ra + 24 : ra)
  const pts = c.stars.map((s) => ({ s, u: -(unwrap(s.ra) * 15) * Math.cos((dec0 * Math.PI) / 180), v: s.dec }))
  const minU = Math.min(...pts.map((p) => p.u))
  const maxU = Math.max(...pts.map((p) => p.u))
  const minV = Math.min(...pts.map((p) => p.v))
  const maxV = Math.max(...pts.map((p) => p.v))
  const scale = Math.min((W - 2 * PAD) / Math.max(maxU - minU, 1), (H - 2 * PAD) / Math.max(maxV - minV, 1))
  const ox = (W - (maxU - minU) * scale) / 2
  const oy = (H - (maxV - minV) * scale) / 2
  return new Map(pts.map((p) => [p.s.name, { ...p.s, x: ox + (p.u - minU) * scale, y: H - (oy + (p.v - minV) * scale) }]))
}

const rnd = seeded(11)
const FIELD = Array.from({ length: 160 }, () => ({ x: rnd() * W, y: rnd() * H, r: rnd() * 1.2 + 0.3, o: rnd() * 0.5 + 0.2 }))

/** How far each star really is, nearest first. */
function DepthView({ c }: { c: Constellation }) {
  const { t } = useLang()
  const stars = c.stars.filter((s) => s.dist).sort((a, b) => a.dist! - b.dist!)
  const maxD = Math.max(...stars.map((s) => s.dist!))
  return (
    <ul className="mt-3 space-y-0.5 text-base leading-snug" aria-label={t(`Distances of the stars in ${c.name[0]}`, `${c.name[1]}: விண்மீன்களின் தொலைவு`)}>
      {stars.map((s) => (
        <li key={s.name} className="grid grid-cols-[6.5rem_minmax(0,1fr)_8.5rem] items-center gap-3">
          <span className="text-star">{t(...starName(s.name))}</span>
          <span className="h-2 rounded-full bg-earth" style={{ width: `${(s.dist! / maxD) * 100}%` }} />
          <span className="text-right whitespace-nowrap tabular-nums">{s.dist!.toLocaleString()} {t('light-years', 'ஒளியாண்டு')}</span>
        </li>
      ))}
    </ul>
  )
}

export function ConstellationsSlide() {
  const { lang, t } = useLang()
  const [id, setId] = useState('orion')
  const [lines, setLines] = useState<'on' | 'off'>('on')
  const [names, setNames] = useState<'on' | 'off'>('off')
  const c = CONSTELLATIONS.find((x) => x.id === id)!
  const pos = useMemo(() => layout(c), [c])

  return (
    <DemoSlide
      kicker="The Night Sky · 3"
      title={t('Constellations: patterns in the stars', 'விண்மீன் கூட்டங்கள்')}
      lead={t('People everywhere joined bright stars into pictures to tell stories, mark the seasons and navigate. Today astronomers divide the whole sky into 88 official constellations.', 'உலகெங்கும் மக்கள் ஒளிரும் விண்மீன்களை இணைத்து உருவங்களாக்கினர்: கதை சொல்ல, பருவங்களை அறிய, வழி காண. இன்று வானியலாளர்கள் முழு வானத்தையும் 88 கூட்டங்களாகப் பிரித்துள்ளனர்.')}
      visual={
        <div className="rounded-2xl border border-space-700 bg-[#04050d] p-2">
          <svg viewBox={`0 0 ${W} ${H}`} className="max-h-[58vh] w-full" role="img" aria-label={t(`Star pattern of ${c.name[0]}`, `விண்மீன் வடிவம்: ${c.name[1]}`)}>
            {FIELD.map((f, i) => (
              <circle key={i} cx={f.x} cy={f.y} r={f.r} fill="#cdd6ff" opacity={f.o} />
            ))}
            {lines === 'on' &&
              c.lines.map(([a, b], i) => {
                const pa = pos.get(a)!
                const pb = pos.get(b)!
                return (
                  <motion.line
                    key={`${c.id}-${a}-${b}`}
                    x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y}
                    stroke="#8b7cf6" strokeWidth={2} strokeOpacity={0.7}
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: i * 0.06, duration: 0.35, ease: EASE_OUT }}
                  />
                )
              })}
            {[...pos.values()].map((s) => (
              <g key={s.name}>
                <circle cx={s.x} cy={s.y} r={Math.max(2.5, 8 - s.mag * 1.7)} fill="#fff" opacity={0.25} />
                <circle cx={s.x} cy={s.y} r={Math.max(1.6, 5.5 - s.mag * 1.2)} fill="#fff" />
                {names === 'on' && <text x={s.x > W - 130 ? s.x - 10 : s.x + 10} y={s.y - 8} fill="#c4b5fd" fontSize={14} textAnchor={s.x > W - 130 ? 'end' : 'start'}>{t(...starName(s.name))}</text>}
              </g>
            ))}
          </svg>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {CONSTELLATIONS.map((x) => (
                <button key={x.id} type="button" onClick={() => setId(x.id)} className={`rounded-lg border px-2 py-1.5 text-sm ${x.id === id ? 'border-star bg-space-700 text-star' : 'border-space-700 text-dim hover:text-star'}`}>
                  {t(...x.name).replace(' (Ursa Major)', '')}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Segmented label={t('Lines', 'கோடுகள்')} value={lines} onChange={setLines} options={[{ value: 'on', label: t('On', 'காட்டு') }, { value: 'off', label: t('Off', 'மறை') }]} />
              <Segmented label={t('Star names', 'பெயர்கள்')} value={names} onChange={setNames} options={[{ value: 'off', label: t('Off', 'மறை') }, { value: 'on', label: t('On', 'காட்டு') }]} />
            </div>
          </Panel>
          <Panel>
            <h2 className="text-2xl font-bold">{t(...c.name)}</h2>
            <div className="text-sm text-sun">{t(...c.meaning)}</div>
            <p className="mt-3 text-dim"><strong className="text-star">{t('How to find it: ', 'கண்டுபிடிப்பது எப்படி: ')}</strong>{t(...c.find)}</p>
            <p className="mt-2 text-dim"><strong className="text-star">{t('Best seen: ', 'சிறப்பாகத் தெரியும் காலம்: ')}</strong>{t(...c.bestSeen)}</p>
            <BasicOnly><p className="mt-2 text-dim">{t(...c.story)}</p></BasicOnly>
          </Panel>
          <Advanced title={t('Not really neighbours', 'உண்மையில் அருகருகே இல்லை')}>
            <p>{lang === 'ta' ? <>ஒரு <Term id="constellation">கூட்டத்தின்</Term> விண்மீன்கள் அருகருகே இருப்பது போலத் தெரிகின்றன. உண்மையில் அவை பெரும்பாலும் வெவ்வேறு தொலைவில் உள்ளன.</> : <>The stars of a <Term id="constellation">constellation</Term> only look close together. They are usually at very different distances.</>}</p>
            {c.stars.some((s) => s.dist) ? (
              <>
                <DepthView c={c} />
                {c.id === 'ursa-major' && (
                  <p className="mt-1">{t('Exception: the five middle stars of the Big Dipper really are a family, born together and moving through space as a group.', 'விதிவிலக்கு: சப்தரிஷியின் நடு ஐந்து விண்மீன்களும் உண்மையில் ஒரே குடும்பம்; ஒன்றாகப் பிறந்து, ஒன்றாக நகர்கின்றன.')}</p>
                )}
                <p className="mt-1 text-xs">{t('Distances are approximate; for some stars they are still uncertain.', 'தொலைவுகள் தோராயமானவை; சிலவற்றுக்கு இன்னும் உறுதியாகவில்லை.')}</p>
              </>
            ) : (
              <p className="mt-2">{t('Choose Orion or the Big Dipper to see their stars’ distances.', 'தொலைவுகளைப் பார்க்க ஓரியனையோ சப்தரிஷியையோ தேர்ந்தெடுங்கள்.')}</p>
            )}
          </Advanced>
        </>
      }
    />
  )
}
