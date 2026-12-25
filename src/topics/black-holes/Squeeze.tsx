import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import { useState } from 'react'
import { Segmented, Slider } from '../../components/Controls'
import { Callout, DemoSlide, Panel, Stat } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { length, sci } from '../../lib/format'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const G = 6.674e-11
const C = 2.998e8

const BODIES = {
  earth: {
    name: bi('Earth', 'பூமி'), mass: 5.972e24, radius: 6.371e6, color: '#4f93d8',
    presets: [
      { label: bi('Real size', 'உண்மை அளவு'), r: 6.371e6 },
      { label: bi('A city (10 km)', 'ஒரு நகரம் (10 கி.மீ)'), r: 1e4 },
      { label: bi('A marble (9 mm)', 'ஒரு கோலிக்குண்டு (9 மி.மீ)'), r: 0.0089 },
    ],
  },
  sun: {
    name: bi('Sun', 'சூரியன்'), mass: 1.989e30, radius: 6.957e8, color: '#ffb347',
    presets: [
      { label: bi('Real size', 'உண்மை அளவு'), r: 6.957e8 },
      { label: bi('White dwarf (Earth-sized)', 'வெண்குறுமீன் (பூமி அளவு)'), r: 6.371e6 },
      { label: bi('Neutron star (12 km)', 'நியூட்ரான் விண்மீன் (12 கி.மீ)'), r: 1.2e4 },
      { label: bi('Black hole (3 km)', 'கருந்துளை (3 கி.மீ)'), r: 2950 },
    ],
  },
}
type BodyId = keyof typeof BODIES

const VIEW = [0, 0, 600, 380] as const

export function SqueezeSlide() {
  const { lang, t } = useLang()
  const [id, setId] = useState<BodyId>('sun')
  const body = BODIES[id]
  const rs = (2 * G * body.mass) / (C * C)
  const logMin = Math.log10(rs * 0.5)
  const logMax = Math.log10(body.radius)
  const [logR, setLogR] = useState(logMax)
  const r = 10 ** Math.min(Math.max(logR, logMin), logMax)
  const isBH = r <= rs
  const vEsc = isBH ? C : Math.sqrt((2 * G * body.mass) / r)
  const density = body.mass / ((4 / 3) * Math.PI * r ** 3) / 1000 // × water
  const frac = (Math.log10(r) - logMin) / (logMax - logMin)
  const px = 12 + 150 * frac
  const rsPx = 12 + 150 * ((Math.log10(rs) - logMin) / (logMax - logMin))

  const status = isBH
    ? { text: t('A black hole! Escape would need more than the speed of light.', 'கருந்துளை! தப்பிக்க ஒளியை விட அதிக வேகம் தேவை.'), color: '#f97316' }
    : vEsc > 0.3 * C
      ? { text: t('Gravity is extreme: escape needs a big fraction of light speed.', 'ஈர்ப்பு மிக மிக அதிகம்: தப்பிக்க ஒளி வேகத்தில் பெரும் பங்கு தேவை.'), color: '#facc15' }
      : { text: t('Squeeze it smaller and gravity at its surface gets stronger.', 'இன்னும் சுருக்கினால் மேற்பரப்பில் ஈர்ப்பு கூடும்.'), color: 'var(--color-dim)' }

  const items: Item[] = [
    isBH
      ? { k: 'blackhole', x: 300, y: 190, r: rsPx }
      : id === 'earth'
        ? { k: 'earth', x: 300, y: 190, r: px, detail: px > 60 ? 5 : 2 }
        : r < 1e8 // squeezed far enough, it is a white-hot star core
          ? { k: 'star', type: 'compact', x: 300, y: 190, r: px, color: '#e4edff', detail: 2 }
          : { k: 'sun', x: 300, y: 190, r: px, detail: 2 },
  ]

  return (
    <DemoSlide
      kicker="Black Holes & Exoplanets · 1"
      title={t('How to make a black hole', 'கருந்துளையை உருவாக்குவது எப்படி')}
      lead={<>{lang === 'ta' ? <>ஒரு நிறையைச் சிறிய பந்தாகச் சுருக்கினால் மேற்பரப்பு ஈர்ப்பு கூடும்; <Term id="escape-velocity">விடுபடு வேகமும்</Term> கூடும். போதிய அளவு சுருக்கினால், தப்பிக்க ஒளியை விட அதிக வேகம் தேவைப்படும்: அதுவே கருந்துளை.</> : <>Squeeze a mass into a smaller ball and its surface gravity grows, so its <Term id="escape-velocity">escape velocity</Term> rises. Squeeze it enough and escape would need more than the speed of light: a black hole.</>}</>}
      visual={
        <Stage3D
          viewBox={VIEW}
          maxVh={60}
          className="w-full rounded-2xl border border-space-700 bg-space-950/60"
          label={isBH ? t(`${body.name[0]} squeezed into a black hole`, `கருந்துளையாகச் சுருங்கிய ${body.name[1]}`) : t(`${body.name[0]} squeezed to a radius of ${length(r)[0]}`, `${length(r)[1]} ஆரத்துக்குச் சுருங்கிய ${body.name[1]}`)}
          items={items}
        >
          {(flat) => (<>
          {/* Event horizon size marker */}
          <circle cx={300} cy={190} r={rsPx} fill="none" stroke="#f97316" strokeDasharray="5 5" strokeOpacity={0.8} />
          {flat && <circle cx={300} cy={190} r={isBH ? rsPx : px} fill={isBH ? '#000' : body.color} />}
          <text x={300} y={190 + Math.max(px, isBH ? rsPx * 2.5 : rsPx) + 26} fill="#f97316" fontSize={15} textAnchor="middle">
            {t(`dashed circle: event horizon size (${length(2 * rs)[0]} across)`, `புள்ளிக்கோட்டு வட்டம்: நிகழ்வெல்லை (அகலம் ${length(2 * rs)[1]})`)}
          </text>
          <text x={20} y={30} fill="var(--color-dim)" fontSize={15}>{t('Log scale, so everything fits', 'மடக்கை அளவுகோல்')}</text>
          </>)}
        </Stage3D>
      }
      panel={
        <>
          <Panel className="space-y-4">
            <Segmented label={t('Squeeze', 'எதைச் சுருக்க?')} value={id} onChange={(v) => { setId(v); setLogR(Math.log10(BODIES[v].radius)) }} options={[{ value: 'earth', label: t('Earth', 'பூமி') }, { value: 'sun', label: t('The Sun', 'சூரியன்') }]} />
            <Slider label={t('Radius', 'ஆரம்')} value={logR} min={logMin} max={logMax} step={0.01} onChange={setLogR} display={t(...length(r))} accent={body.color} />
            <div className="flex flex-wrap gap-1.5">
              {body.presets.map((p) => (
                <button key={p.label[0]} type="button" onClick={() => setLogR(Math.log10(p.r))} className="rounded-full border border-space-600 px-2.5 py-1 text-xs text-dim hover:text-star">{t(...p.label)}</button>
              ))}
            </div>
          </Panel>
          <Callout color={status.color}>{status.text}</Callout>
          <Panel className="grid grid-cols-2 gap-4">
            <Stat label={t('Escape speed', 'விடுபடு வேகம்')} value={isBH ? t('> light speed', '> ஒளி வேகம்') : t(`${sci(vEsc / 1000)} km/s`, `${sci(vEsc / 1000)} கி.மீ/வி`)} hint={isBH ? t('light cannot escape', 'ஒளியும் தப்ப முடியாது') : t(`${Number(((vEsc / C) * 100).toPrecision(2))}% of light speed`, `ஒளி வேகத்தில் ${Number(((vEsc / C) * 100).toPrecision(2))}%`)} />
            <Stat label={t('Density', 'அடர்த்தி')} value={`${sci(density)} ×`} hint={t('water', 'நீரைப் போல்')} />
          </Panel>
          <BasicOnly>
            <p className="text-dim">
              {t("Black holes aren't cosmic vacuum cleaners. If the Sun became a black hole of the same mass, Earth would keep orbiting just as before (but in the dark!).", 'கருந்துளைகள் எல்லாவற்றையும் உறிஞ்சும் கருவிகள் அல்ல. சூரியன் அதே நிறையுள்ள கருந்துளையானால், பூமி முன்போலவே சுற்றிக்கொண்டிருக்கும் (ஆனால் இருட்டில்!).')}
            </p>
          </BasicOnly>
          <Advanced title={t('Schwarzschild radius', 'ஷ்வார்சைல்டு ஆரம்')}>
            <p>{lang === 'ta' ? <>விடுபடு வேகம் √(2GM/R) = c எனக் கொண்டால் <Term id="event-horizon">நிகழ்வெல்லையின்</Term> ஆரம் கிடைக்கும்: R<sub>s</sub> = 2GM/c².</> : <>Setting escape speed √(2GM/R) equal to c gives the <Term id="event-horizon">event horizon</Term> radius R<sub>s</sub> = 2GM/c².</>}</p>
            <p className="mt-2 font-mono text-star">R<sub>s</sub>({t(...body.name)}) = {t(...length(rs))}</p>
            <p className="mt-2">{t('Real black holes form when massive stars collapse, or grow to millions of Suns in galaxy centres. In 2019 the Event Horizon Telescope imaged the shadow of the one in galaxy M87.', 'பெருநிறை விண்மீன்கள் சரியும்போது கருந்துளைகள் உருவாகின்றன; திரள்களின் மையங்களில் பல லட்சம் சூரிய நிறைக்கும் மேல் வளர்கின்றன. 2019-இல் நிகழ்வெல்லைத் தொலைநோக்கி (EHT) M87 திரளில் உள்ள கருந்துளையின் நிழலைப் படமெடுத்தது.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
