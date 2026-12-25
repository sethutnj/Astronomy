import { useLang } from '../../hooks/useLang'
import { useEffect, useRef, useState } from 'react'
import { PlayButton, Segmented, Slider } from '../../components/Controls'
import { DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { seeded } from '../stars/physics'
import { CONSTELLATIONS, POLARIS, starsOf, type CatStar } from './catalog'

const W = 960
const H = 500
const HORIZON = 440
const K = 3.6 // px per degree

type SkyStar = CatStar & { group?: string }

const rnd = seeded(7)
const BACKGROUND: SkyStar[] = Array.from({ length: 650 }, (_, i) => ({
  name: `bg${i}`,
  ra: rnd() * 24,
  dec: (Math.asin(rnd() * 2 - 1) * 180) / Math.PI,
  mag: 2.5 + rnd() * 3,
}))

const NAMED: SkyStar[] = [
  { ...POLARIS, group: 'Polaris' },
  ...starsOf('ursa-major').map((s) => ({ ...s, group: 'Big Dipper' })),
  ...starsOf('cassiopeia').map((s) => ({ ...s, group: 'Cassiopeia' })),
  ...starsOf('crux').map((s) => ({ ...s, group: 'Southern Cross' })),
  ...starsOf('orion').map((s) => ({ ...s, group: 'Orion' })),
  ...starsOf('scorpius').map((s) => ({ ...s, group: 'Scorpius' })),
]
const GROUP_TA: Record<string, string> = { Polaris: 'துருவ விண்மீன்', 'Big Dipper': 'சப்தரிஷி', Cassiopeia: 'காசியோபியா', 'Southern Cross': 'தெற்குச் சிலுவை', Orion: 'ஓரியன்', Scorpius: 'விருச்சிகம்' }
const ALL = [...BACKGROUND, ...NAMED]
const LINES = CONSTELLATIONS.filter((c) => ['ursa-major', 'cassiopeia', 'crux', 'orion', 'scorpius'].includes(c.id))

/** Screen position of a star at local sidereal time `lst` (hours) for latitude `lat`. */
function project(s: CatStar, lst: number, lat: number) {
  const sign = lat >= 0 ? 1 : -1
  const poleY = HORIZON - Math.abs(lat) * K
  const p = 90 - sign * s.dec // angular distance from the visible pole
  const ha = ((lst - s.ra) / 24) * Math.PI * 2
  return { x: W / 2 - sign * p * K * Math.sin(ha), y: poleY - p * K * Math.cos(ha), p }
}

const radiusFor = (mag: number) => Math.max(0.6, 3.4 - mag * 0.55)

const HILLS = `M 0 ${HORIZON} Q 80 ${HORIZON - 18} 160 ${HORIZON - 6} T 330 ${HORIZON - 12} L 350 ${HORIZON - 40} L 360 ${HORIZON - 12} Q 480 ${HORIZON - 25} 560 ${HORIZON - 8} T 800 ${HORIZON - 14} T 960 ${HORIZON - 10} L 960 ${H} L 0 ${H} Z`

export function StarTrailsSlide() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { lang, t } = useLang()
  const [lat, setLat] = useState(28)
  const [trails, setTrails] = useState<'on' | 'off'>('off')
  const [playing, setPlaying] = useState(true)
  const [hours, setHours] = useState(0)
  const state = useRef({ lst: 11, lat, trails, playing, lang, hours: 0 })
  const trailCanvas = useRef<HTMLCanvasElement | null>(null)

  // The animation loop reads the latest settings from this ref.
  useEffect(() => {
    state.current.playing = playing
    state.current.lang = lang
  }, [playing, lang])

  // Reset the exposure when the view changes.
  useEffect(() => {
    state.current.lat = lat
    state.current.trails = trails
    const trail = trailCanvas.current
    trail?.getContext('2d')?.clearRect(0, 0, trail.width, trail.height)
    state.current.hours = 0
  }, [lat, trails])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const trail = document.createElement('canvas')
    trail.width = W * dpr
    trail.height = H * dpr
    trailCanvas.current = trail
    const tctx = trail.getContext('2d')!
    tctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    let frame = 0
    let last = performance.now()
    let uiTimer = 0
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      const s = state.current
      const say = (en: string, ta: string) => (s.lang === 'ta' ? ta : en)
      if (s.playing) {
        const dh = dt * 1.2 // sidereal hours per second
        s.lst = (s.lst + dh) % 24
        s.hours += dh
      }

      const sky = ctx.createLinearGradient(0, 0, 0, HORIZON)
      sky.addColorStop(0, '#03040c')
      sky.addColorStop(1, '#101a3a')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, W, H)

      if (s.trails === 'on') {
        for (const st of ALL) {
          const p = project(st, s.lst, s.lat)
          if (p.y > HORIZON) continue
          tctx.fillStyle = st.group ? 'rgba(255,230,180,0.5)' : 'rgba(200,215,255,0.28)'
          tctx.beginPath()
          tctx.arc(p.x, p.y, radiusFor(st.mag) * 0.7, 0, Math.PI * 2)
          tctx.fill()
        }
        ctx.drawImage(trail, 0, 0, W, H)
      }

      // Constellation lines
      ctx.strokeStyle = 'rgba(139,124,246,0.55)'
      ctx.lineWidth = 1.5
      for (const c of LINES) {
        for (const [a, b] of c.lines) {
          const sa = c.stars.find((x) => x.name === a)!
          const sb = c.stars.find((x) => x.name === b)!
          const pa = project(sa, s.lst, s.lat)
          const pb = project(sb, s.lst, s.lat)
          if (pa.y > HORIZON && pb.y > HORIZON) continue
          ctx.beginPath()
          ctx.moveTo(pa.x, pa.y)
          ctx.lineTo(pb.x, pb.y)
          ctx.stroke()
        }
      }

      for (const st of ALL) {
        const p = project(st, s.lst, s.lat)
        if (p.y > HORIZON || p.x < -10 || p.x > W + 10 || p.y < -10) continue
        ctx.fillStyle = st.name === 'Polaris' ? '#fff' : st.group ? '#ffe9c4' : 'rgba(220,228,255,0.85)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, radiusFor(st.mag), 0, Math.PI * 2)
        ctx.fill()
      }

      // Group labels
      ctx.font = '600 14px ui-sans-serif, system-ui'
      ctx.textAlign = 'center'
      const groups = new Map<string, { x: number; y: number; n: number }>()
      for (const st of NAMED) {
        const p = project(st, s.lst, s.lat)
        if (p.y > HORIZON - 5) continue
        const g = groups.get(st.group!) ?? { x: 0, y: 0, n: 0 }
        groups.set(st.group!, { x: g.x + p.x, y: g.y + p.y, n: g.n + 1 })
      }
      for (const [name, g] of groups) {
        if (name === 'Polaris' && s.lat < 0) continue
        ctx.fillStyle = name === 'Polaris' ? '#fff' : '#c4b5fd'
        ctx.fillText(say(name, GROUP_TA[name]), g.x / g.n, g.y / g.n + (name === 'Polaris' ? -12 : 26))
      }
      if (s.lat < 0) {
        ctx.fillStyle = '#fff'
        ctx.fillText(say('South celestial pole (no bright star)', 'தென் வான துருவம் (ஒளிரும் விண்மீன் இல்லை)'), W / 2, HORIZON - Math.abs(s.lat) * K - 12)
        ctx.strokeStyle = 'rgba(255,255,255,0.6)'
        ctx.beginPath()
        ctx.arc(W / 2, HORIZON - Math.abs(s.lat) * K, 4, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Ground
      ctx.fillStyle = '#05070d'
      ctx.fill(new Path2D(HILLS))
      ctx.fillStyle = '#9aa3c7'
      ctx.font = '700 16px ui-sans-serif, system-ui'
      ctx.fillText(s.lat >= 0 ? say('N', 'வடக்கு') : say('S', 'தெற்கு'), W / 2, H - 22)
      ctx.font = '13px ui-sans-serif, system-ui'
      ctx.fillText(s.lat >= 0 ? say('← West', '← மேற்கு') : say('← East', '← கிழக்கு'), 60, H - 22)
      ctx.fillText(s.lat >= 0 ? say('East →', 'கிழக்கு →') : say('West →', 'மேற்கு →'), W - 60, H - 22)

      uiTimer += dt
      if (uiTimer > 0.25) {
        uiTimer = 0
        setHours(s.hours)
      }
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [])

  const hemisphere = lat >= 0 ? 'north' : 'south'
  return (
    <DemoSlide
      fact="star-trails"
      kicker="The Night Sky · 1"
      title={t('Why do the stars move across the sky?', 'விண்மீன்கள் வானில் ஏன் நகர்கின்றன?')}
      lead={t(
        `Because Earth spins! Facing ${hemisphere}, the whole sky seems to turn around a point above Earth's axis: the celestial pole. Turn on “long exposure” to draw star trails, like a camera left open all night.`,
        `பூமி சுழல்வதால்! ${lat >= 0 ? 'வடக்கே' : 'தெற்கே'} பார்த்தால், பூமியின் அச்சுக்கு நேரே உள்ள புள்ளியை (வான துருவம்) முழு வானமும் சுற்றுவது போலத் தெரியும். “விண்மீன் தடங்களை” இயக்கிப் பாருங்கள்: இரவு முழுவதும் திறந்திருக்கும் கேமரா போலத் தடங்கள் வரையும்.`,
      )}
      visual={<canvas ref={canvasRef} className="aspect-[48/25] w-full rounded-2xl border border-space-700" role="img" aria-label={t(`Night sky facing ${hemisphere} from latitude ${Math.abs(lat)}°, stars circling the celestial pole.`, `அட்சரேகை ${Math.abs(lat)}°-இல் இரவு வானம்; விண்மீன்கள் வான துருவத்தைச் சுற்றுகின்றன.`)} />}
      panel={
        <>
          <Panel className="space-y-4">
            <div className="flex items-center justify-between">
              <Stat label={t('Time passed', 'கடந்த நேரம்')} value={t(`${Math.floor(hours)} h ${String(Math.floor((hours % 1) * 60)).padStart(2, '0')} min`, `${Math.floor(hours)} மணி ${String(Math.floor((hours % 1) * 60)).padStart(2, '0')} நிமி`)} />
              <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
            </div>
            <Slider label={t('Your latitude', 'உங்கள் அட்சரேகை')} value={lat} min={-60} max={80} onChange={setLat} display={`${Math.abs(lat)}° ${lat >= 0 ? t('N', 'வ') : t('S', 'தெ')}`} accent="#ff5d73" />
            <Segmented label={t('Long exposure (star trails)', 'விண்மீன் தடங்கள்')} value={trails} onChange={setTrails} options={[{ value: 'off', label: t('Off', 'அணை') }, { value: 'on', label: t('On', 'இயக்கு') }]} />
          </Panel>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t('Pole height', 'துருவத்தின் உயரம்')} value={`${Math.abs(lat)}°`} hint={t('= your latitude', '= உங்கள் அட்சரேகை')} />
            <Stat label={t('Never set', 'ஒருபோதும் மறையாதவை')} value={t(`within ${Math.abs(lat)}°`, `${Math.abs(lat)}°-க்குள்`)} hint={t('of the pole (circumpolar)', 'துருவத்திலிருந்து')} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">{t("Polaris barely moves because Earth's axis points almost straight at it. Travellers have used it to find north for thousands of years.", 'பூமியின் அச்சு ஏறக்குறைய நேராகத் துருவ விண்மீனை நோக்குவதால் அது நகர்வதே இல்லை போலத் தெரியும். பயணிகள் நெடுங்காலமாக அதைக் கொண்டு வடக்கை அறிந்தனர்.')}</p>
          </BasicOnly>
          <Advanced title={t('Sidereal time', 'விண்மீன் நேரம்')}>
            <p>{t('The sky turns 15° per hour (360° in 23 h 56 min). Stars rise about 4 minutes earlier each night, so the night sky changes with the seasons.', 'வானம் மணிக்கு 15° சுழல்கிறது (23 மணி 56 நிமிடத்தில் 360°). விண்மீன்கள் ஒவ்வோர் இரவும் சுமார் 4 நிமிடம் முன்னதாக உதிக்கின்றன; எனவே பருவத்துக்கேற்ப இரவு வானம் மாறுகிறது.')}</p>
            <p className="mt-2">{t('A star never sets if its declination δ > 90° − φ (northern hemisphere). The altitude of the celestial pole equals your latitude φ.', 'நடுவரை விலக்கம் δ > 90° − φ என்றால் அந்த விண்மீன் மறையாது (வடக்கு அரைக்கோளம்). வான துருவத்தின் உயரம் = உங்கள் அட்சரேகை φ.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
