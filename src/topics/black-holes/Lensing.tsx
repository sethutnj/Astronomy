import { useLang } from '../../hooks/useLang'
import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Segmented, Slider } from '../../components/Controls'
import { DemoSlide, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { ErrorBoundary } from '../../components/ErrorBoundary'
import { GALAXIES, H, SKY, STARS, W } from './field'

const LensScene = lazy(() => import('./LensScene'))

/** The same sky as simple blobs, for the moment before the 3D view starts or if it cannot run. */
function makeSource(): ImageData {
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')!
  ctx.fillStyle = SKY
  ctx.fillRect(0, 0, W, H)
  for (const s of STARS) {
    ctx.fillStyle = s.tint
    ctx.fillRect(s.x, s.y, s.r * 1.4, s.r * 1.4)
  }
  for (const { x, y, r, tint, pitch, roll } of GALAXIES) {
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
    g.addColorStop(0, '#fff')
    g.addColorStop(0.3, tint)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate((-roll * Math.PI) / 180)
    ctx.scale(1, pitch ? Math.sin((pitch * Math.PI) / 180) : 0.8)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  return ctx.getImageData(0, 0, W, H)
}

export function LensingSlide() {
  const { lang, t } = useLang()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const source = useRef<ImageData | null>(null)
  const [lens, setLens] = useState({ x: W / 2 + 24, y: H / 2 - 12 }) // just off the middle galaxy, so an arc shows at once
  const [einstein, setEinstein] = useState(40)
  const [on, setOn] = useState<'on' | 'off'>('on')

  const [ready, setReady] = useState(false)

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx || ready) return
    source.current ??= makeSource()
    const src = source.current.data
    const out = ctx.createImageData(W, H)
    const dst = out.data
    const e2 = einstein * einstein
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        let sx = x
        let sy = y
        if (on === 'on') {
          const dx = x - lens.x
          const dy = y - lens.y
          const r2 = dx * dx + dy * dy + 0.01
          // Point-mass lens equation: β = θ − θE² θ / |θ|²
          sx = Math.round(x - (dx * e2) / r2)
          sy = Math.round(y - (dy * e2) / r2)
        }
        const o = (y * W + x) * 4
        if (sx < 0 || sy < 0 || sx >= W || sy >= H) {
          dst[o] = 4
          dst[o + 1] = 5
          dst[o + 2] = 13
        } else {
          const i = (sy * W + sx) * 4
          dst[o] = src[i]
          dst[o + 1] = src[i + 1]
          dst[o + 2] = src[i + 2]
        }
        dst[o + 3] = 255
      }
    }
    ctx.putImageData(out, 0, 0)
  }, [lens, einstein, on, ready])

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setLens({ x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H })
  }

  return (
    <DemoSlide
      fact="lensing"
      kicker="Black Holes & Exoplanets · 2"
      title={t('Gravity bends light', 'ஈர்ப்பு ஒளியை வளைக்கிறது')}
      lead={t('Einstein predicted that mass bends space, so light passing a heavy object curves, like a lens. Move your pointer (or finger) over the picture to slide an invisible mass in front of distant galaxies.', 'நிறை விண்வெளியை வளைக்கும் என்று ஐன்ஸ்டீன் கணித்தார்; எனவே கனமான பொருளைக் கடக்கும் ஒளி, வில்லையில் போல வளைகிறது. படத்தின் மேல் சுட்டியை (அல்லது விரலை) நகர்த்தி, தொலைதூரத் திரள்களின் முன் ஒரு கண்ணுக்குத் தெரியாத நிறையை நகர்த்துங்கள்.')}
      visual={
        <div
          data-view={ready ? '3d' : 'flat'}
          onPointerMove={move}
          onPointerDown={move}
          className="relative aspect-[19/10] w-full cursor-crosshair touch-none overflow-hidden rounded-2xl border border-space-700"
          role="img"
          aria-label={t('Background galaxies distorted by a gravitational lens. Move the pointer to move the lens.', 'ஈர்ப்பு வில்லையால் உருமாறிய பின்னணித் திரள்கள். வில்லையை நகர்த்த சுட்டியை நகர்த்துங்கள்.')}
        >
          <canvas ref={canvasRef} width={W} height={H} className="absolute inset-0 h-full w-full" />
          <div className="pointer-events-none absolute inset-0 [&_canvas]:!h-full [&_canvas]:!w-full">
            <ErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <LensScene lens={lens} ring={on === 'on' ? einstein : 0} onReady={setReady} />
              </Suspense>
            </ErrorBoundary>
          </div>
          {on === 'on' && (
            <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <circle cx={lens.x} cy={lens.y} r={5} fill="none" stroke="#fbbf24" strokeOpacity={0.8} strokeWidth={1.2} strokeDasharray="3 4" />
            </svg>
          )}
        </div>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Segmented label={t('Gravity of the lens', 'வில்லையின் ஈர்ப்பு')} value={on} onChange={setOn} options={[{ value: 'on', label: t('On', 'காட்டு') }, { value: 'off', label: t('Off (true view)', 'மறை (உண்மைக் காட்சி)') }]} />
            <Slider label={t('Mass of the lens', 'வில்லையின் நிறை')} value={einstein} min={5} max={90} onChange={setEinstein} display={einstein < 30 ? t('Small', 'சிறியது') : einstein < 60 ? t('Large', 'பெரியது') : t('Huge (galaxy cluster)', 'மிகப்பெரியது (திரள் கொத்து)')} accent="#fbbf24" />
            <button type="button" onClick={() => setLens({ x: W / 2, y: H / 2 })} className="w-full rounded-lg border border-space-600 py-1.5 text-sm text-dim hover:text-star">{t('Line up perfectly → Einstein ring', 'நேர்க்கோட்டில் வை → ஐன்ஸ்டீன் வளையம்')}</button>
          </Panel>
          <BasicOnly>
            <p className="text-dim">
              {t('Galaxies behind the lens are stretched into arcs, and some appear twice. When everything lines up exactly, the light makes a complete ring.', 'வில்லைக்குப் பின்னுள்ள திரள்கள் வில்களாக நீள்கின்றன; சில இருமுறை தெரியும். எல்லாம் சரியாக நேர்க்கோட்டில் வந்தால் ஒளி முழு வளையமாகும்.')}
            </p>
          </BasicOnly>
          <Panel>
            <p className="text-dim">
              {lang === 'ta' ? <>வானியலாளர்கள் இந்த விளைவால் திரள் கொத்துகளின் நிறையை அளக்கிறார்கள், <Term id="dark-matter">இருண்ட பொருள்</Term> எங்குள்ளது என்று அறிகிறார்கள், மிகத் தொலைவான திரள்களைப் பெரிதாக்கும் இயற்கைத் தொலைநோக்கியாகவும் பயன்படுத்துகிறார்கள்.</> : <>Astronomers use lensing to weigh galaxy clusters, map invisible <Term id="dark-matter">dark matter</Term>, and as natural telescopes that magnify the most distant galaxies.</>}
            </p>
          </Panel>
          <Advanced title={t('The lens equation', 'வில்லைச் சமன்பாடு')}>
            <p>{lang === 'ta' ? <>புள்ளி நிறைக்கு: β = θ − θ<sub>E</sub>² / θ. இங்கே β உண்மையான இடம், θ தெரியும் இடம், θ<sub>E</sub> = √(4GM/c² · D<sub>LS</sub>/(D<sub>L</sub>D<sub>S</sub>)) ஐன்ஸ்டீன் ஆரம்.</> : <>For a point mass: β = θ − θ<sub>E</sub>² / θ, where β is the true position, θ the seen position, and θ<sub>E</sub> = √(4GM/c² · D<sub>LS</sub>/(D<sub>L</sub>D<sub>S</sub>)) the Einstein radius.</>}</p>
            <p className="mt-2">{t("Light passing the Sun's edge bends by 1.75″. Measured in the 1919 eclipse, it made Einstein famous.", 'சூரிய விளிம்பைக் கடக்கும் ஒளி 1.75″ வளைகிறது. 1919 கிரகணத்தில் இதை அளந்தபோது ஐன்ஸ்டீன் உலகப் புகழ் பெற்றார்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
