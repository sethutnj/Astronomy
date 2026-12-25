import { useLang } from '../../hooks/useLang'
import { useEffect, useRef, useState } from 'react'
import { Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { wavelengthToCss } from '../../lib/color'

const W = 760
const H = 300
const WAVE_SPEED = 120 // px per second
const PERIOD = 0.45 // seconds between wave crests
const H_LINES = [410.2, 434.0, 486.1, 656.3]
const C_KMS = 299_792

/** Relativistic Doppler factor for speed β = v/c (positive = moving away). */
const factor = (beta: number) => Math.sqrt((1 + beta) / (1 - beta))

export function DopplerSlide() {
  const { lang, t } = useLang()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [beta, setBeta] = useState(0.3)
  const betaRef = useRef(beta)
  useEffect(() => {
    betaRef.current = beta
  }, [beta])
  const langRef = useRef(lang)
  useEffect(() => {
    langRef.current = lang
  }, [lang])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    // Source oscillates around the centre so it stays on screen; crests remember where they were emitted.
    let t = 0
    let x = W / 2
    let lastEmit = 0
    let crests: { x: number; t: number }[] = []
    let frame = 0
    let last = performance.now()

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      t += dt
      // "Away from you" = moving right, since you stand on the left.
      x += betaRef.current * WAVE_SPEED * dt
      if (x > W - 120) x = 120
      if (x < 120) x = W - 120
      if (t - lastEmit >= PERIOD) {
        crests.push({ x, t })
        lastEmit = t
      }
      crests = crests.filter((c) => (t - c.t) * WAVE_SPEED < W * 1.2)

      ctx.clearRect(0, 0, W, H)
      for (const c of crests) {
        const r = (t - c.t) * WAVE_SPEED
        ctx.strokeStyle = `rgba(160,190,255,${Math.max(0.1, 0.8 - r / W)})`
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(c.x, H / 2, r, 0, Math.PI * 2)
        ctx.stroke()
      }
      // Star
      const glow = ctx.createRadialGradient(x, H / 2, 0, x, H / 2, 30)
      glow.addColorStop(0, 'rgba(255,240,200,1)')
      glow.addColorStop(1, 'rgba(255,200,120,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(x, H / 2, 30, 0, Math.PI * 2)
      ctx.fill()
      // Observers
      ctx.font = '600 15px ui-sans-serif, system-ui'
      ctx.textAlign = 'center'
      ctx.fillStyle = '#6ec3ff'
      ctx.beginPath()
      ctx.arc(30, H / 2, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillText(langRef.current === 'ta' ? 'நீங்கள்' : 'You', 30, H / 2 + 34)
      ctx.fillStyle = '#9aa3c7'
      ctx.beginPath()
      ctx.arc(W - 30, H / 2, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillText(langRef.current === 'ta' ? 'நண்பர்' : 'Friend', W - 30, H / 2 + 34)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [])

  const f = factor(beta)
  const z = f - 1
  const away = beta > 0.005
  const toward = beta < -0.005
  const result = away ? t('Moving away from you: light stretched → redshift', 'உங்களை விட்டு விலகுகிறது: ஒளி நீள்கிறது → செம்பெயர்ச்சி') : toward ? t('Moving toward you: light squashed → blueshift', 'உங்களை நோக்கி வருகிறது: ஒளி சுருங்குகிறது → நீலப்பெயர்ச்சி') : t('Not moving: no shift', 'நகரவில்லை: பெயர்ச்சி இல்லை')

  return (
    <DemoSlide
      notesBeside
      kicker="Light & Telescopes · 3"
      title={t('Doppler shift: hearing and seeing motion', 'டாப்ளர் விளைவு: நகர்வைக் காண்பது')}
      lead={<>{lang === 'ta' ? <>விலகிச் செல்லும் சைரனின் ஒலி தாழ்கிறது. ஒளியும் அப்படியே: விலகும் விண்மீனின் அலைகள் நீண்டு சிவப்பை நோக்கி நகர்கின்றன (<Term id="redshift">செம்பெயர்ச்சி</Term>); நெருங்கும் விண்மீனின் ஒளி நீலத்தை நோக்கி நகர்கிறது.</> : <>A siren sounds lower as it drives away. Light does the same: a star moving away has its waves stretched to redder colours (a <Term id="redshift">redshift</Term>); one moving toward us is shifted bluer.</>}</>}
      visual={
        <div className="space-y-3">
          <canvas ref={canvasRef} className="aspect-[76/30] w-full rounded-2xl border border-space-700 bg-space-950/70" role="img" aria-label={t(`A star emitting waves while ${result.toLowerCase()}`, `அலைகளை வெளியிடும் விண்மீன். ${result}`)} />
          <div className="rounded-2xl border border-space-700 bg-space-950/60 p-3">
            <svg viewBox="-10 -26 660 158" className="w-full" role="img" aria-label={t('Hydrogen lines in the lab compared with the shifted lines you observe', 'ஆய்வகத்தில் ஹைட்ரஜன் கோடுகளும், நீங்கள் காணும் நகர்ந்த கோடுகளும்')}>
              {[
                { label: t('Hydrogen in the lab (not moving)', 'ஆய்வகத்தில் ஹைட்ரஜன் (நகரவில்லை)'), lines: H_LINES, y: 0 },
                { label: t(`What you see (×${f.toFixed(2)})`, `நீங்கள் காண்பது (×${f.toFixed(2)})`), lines: H_LINES.map((l) => l * f), y: 70 },
              ].map((row) => (
                <g key={row.label} transform={`translate(0 ${row.y})`}>
                  <text x={0} y={-6} fill="var(--color-dim)" fontSize={18}>{row.label}</text>
                  {Array.from({ length: 160 }, (_, i) => {
                    const nm = 380 + (i / 160) * 340
                    return <rect key={i} x={(i / 160) * 640} y={0} width={4.6} height={36} fill={wavelengthToCss(nm)} />
                  })}
                  {row.lines
                    .filter((l) => l >= 380 && l <= 720)
                    .map((l) => (
                      <rect key={l} x={((l - 380) / 340) * 640 - 1.5} y={0} width={3} height={36} fill="#000" />
                    ))}
                </g>
              ))}
            </svg>
          </div>
        </div>
      }
      panel={
        <>
          <Panel className="space-y-3">
            <Slider label={t("Star's speed (+ away from you, − toward you)", 'விண்மீனின் வேகம் (+ விலகல், − நெருங்கல்)')} value={beta} min={-0.5} max={0.5} step={0.01} onChange={setBeta} display={`${beta > 0 ? '+' : ''}${(beta * 100).toFixed(0)}% ${t('of light speed', 'ஒளி வேகம்')}`} accent={away ? '#f87171' : toward ? '#60a5fa' : 'var(--color-dim)'} />
            <button type="button" onClick={() => setBeta(0)} className="w-full rounded-lg border border-space-600 py-1.5 text-sm text-dim hover:text-star">{t('Stop the star', 'விண்மீனை நிறுத்து')}</button>
          </Panel>
          <Callout color={away ? '#f87171' : toward ? '#60a5fa' : 'var(--color-dim)'}>{result}</Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t('Speed', 'வேகம்')} value={t(`${Math.round(Math.abs(beta) * C_KMS).toLocaleString()} km/s`, `${Math.round(Math.abs(beta) * C_KMS).toLocaleString()} கி.மீ/வி`)} />
            <Stat label={t('Red Hα line seen at', 'சிவப்பு Hα கோடு தெரிவது')} value={`${(656.3 * f).toFixed(0)} nm`} hint={t('lab: 656 nm', 'ஆய்வகத்தில்: 656 nm')} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">{t('Real stars move far slower than this, so their shifts are tiny, but very precise instruments can measure them. Almost every distant galaxy is redshifted: the Universe is expanding.', 'உண்மை விண்மீன்கள் இதை விட மிக மெதுவாக நகர்வதால் பெயர்ச்சி மிகச் சிறியது; ஆனால் நுண்கருவிகளால் அளக்க முடியும். தொலைதூரத் திரள்கள் ஏறக்குறைய அனைத்தும் செம்பெயர்ச்சி காட்டுகின்றன: பிரபஞ்சம் விரிவடைகிறது.')}</p>
          </BasicOnly>
          <Advanced title={t('Measuring speed', 'வேகத்தை அளத்தல்')}>
            <p>{t('Redshift z = Δλ / λ. For small speeds v ≈ c·z. Exactly: 1 + z = √((1 + β)/(1 − β)).', 'செம்பெயர்ச்சி z = Δλ / λ. குறைந்த வேகங்களில் v ≈ c·z. துல்லியமாக: 1 + z = √((1 + β)/(1 − β)).')}</p>
            <p className="mt-2 font-mono text-star">z = {z.toFixed(3)}</p>
            <p className="mt-2">{t('Tiny periodic Doppler wobbles of stars revealed the first planet around a Sun-like star (51 Pegasi b, 1995).', 'விண்மீனின் சிறு டாப்ளர் அசைவுகளே, சூரியன் போன்ற விண்மீனைச் சுற்றும் முதல் கோளைக் காட்டிக்கொடுத்தன (51 பெகாசி b, 1995).')}</p>
          </Advanced>
        </>
      }
    />
  )
}
