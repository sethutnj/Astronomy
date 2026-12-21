import { motion } from 'framer-motion'
import { useEffect, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ClubBrand, DevelopedBy } from '../components/Brand'
import { ChevronRight } from '../components/Icons'
import { LanguageToggle } from '../components/LanguageToggle'
import { LevelToggle } from '../components/LevelToggle'
import type { Item } from '../components/lowpoly/items'
import { Stage3D } from '../components/lowpoly/Stage3D'
import { TopicPicture } from '../components/TopicPicture'
import { TonightCard } from '../components/TonightCard'
import { topicText, topics, type Topic } from '../data/topics'
import { useLang } from '../hooks/useLang'
import { useWide } from '../hooks/useWide'
import { EASE_OUT } from '../lib/motion'
import { openTopic } from '../lib/openTopic'

const START = '/topic/intro/1'

/** A clicker's "next" (→, Space, Page Down) or Enter starts the presentation from Home. */
function useStartKeys() {
  const navigate = useNavigate()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      // Leave keys alone while a button, link or field has focus: they have their own meaning there.
      if (e.target instanceof Element && e.target.closest('a, button, input, textarea, select, [role="radio"]')) return
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault()
        navigate(START)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])
}

/** Opens a topic with the picture inside the clicked card growing into the slide. Ctrl-click and the like still open a new tab. */
function useOpen() {
  const navigate = useNavigate()
  return (e: MouseEvent<HTMLAnchorElement>, to: string, picture: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    openTopic(navigate, to, e.currentTarget.querySelector<HTMLElement>(picture))
  }
}

const TAMIL = topics.find((tp) => tp.id === 'tamil-astronomy')!
const COURSE = topics.filter((tp) => tp !== TAMIL)

const EARTH_VIEW = [0, 0, 800, 400] as const
/** Earth rising from behind the course list, with South India on the sunlit side, and the Moon beyond it. */
const EARTH_ITEMS: Item[] = [
  { k: 'moon', x: 205, y: 118, r: 24, z: -60, sun: [-0.7, 0.5, 0.5], night: 0.1 },
  { k: 'earth', x: 530, y: 430, r: 310, depth: 200, turn: -170, pitch: -12, tilt: 0, sun: [-0.62, 0.62, 0.48], night: 0.09, detail: 5 },
  // Two satellites, one swinging out on each side. Drawn far larger than life, or they could not be seen.
  { k: 'satellite', x: 530, y: 430, r: 25, orbit: { a: 372, b: 120, lean: 56, seconds: 44, start: 0.93, depth: 250, color: '#ffb347' } },
  { k: 'satellite', x: 530, y: 430, r: 19, orbit: { a: 366, b: 70, lean: 118, seconds: 58, start: 0.05, depth: 250, color: '#9fd2ff' } },
]

function EarthPicture() {
  const { t } = useLang()
  return (
    <Stage3D
      viewBox={EARTH_VIEW}
      className="w-full"
      label={t('The Earth with India in sunlight, and the Moon behind it', 'சூரிய ஒளியில் இந்தியாவுடன் பூமி, அதன் பின்னால் நிலா')}
      items={EARTH_ITEMS}
      under={
        <>
          <defs>
            <radialGradient id="home-air">
              <stop offset="88%" stopColor="#6ec3ff" stopOpacity={0.5} />
              <stop offset="94%" stopColor="#4b8fe0" stopOpacity={0.14} />
              <stop offset="100%" stopColor="#4b8fe0" stopOpacity={0} />
            </radialGradient>
            <linearGradient id="home-air-side" x1={0} y1={0} x2={1} y2={0}>
              <stop offset="15%" stopColor="#fff" />
              <stop offset="85%" stopColor="#fff" stopOpacity={0.1} />
            </linearGradient>
            <mask id="home-air-mask"><rect width={800} height={400} fill="url(#home-air-side)" /></mask>
          </defs>
          {/* Air glowing along the sunlit edge */}
          <circle cx={530} cy={430} r={350} fill="url(#home-air)" mask="url(#home-air-mask)" />
        </>
      }
    >
      {(flat) => (<>
        {flat && <><circle cx={530} cy={430} r={310} fill="#1d5f9e" /><circle cx={205} cy={118} r={24} fill="#8b8d98" /></>}
        {/* The club's home town */}
        {!flat && (
          <g>
            <path d="M 507 241 L 548 290 L 558 290" fill="none" stroke="#fff" strokeWidth={1.4} />
            <circle cx={507} cy={241} r={5} fill="var(--color-tasc)" stroke="#fff" strokeWidth={1.6} />
            <text x={563} y={295} fill="#fff" stroke="#0b3a55" strokeWidth={3.5} paintOrder="stroke" fontSize={16} fontWeight={700}>{t('Thanjavur', 'தஞ்சாவூர்')}</text>
          </g>
        )}
      </>)}
    </Stage3D>
  )
}

const TAMIL_VIEW = [0, 0, 320, 130] as const
const TAMIL_ITEMS: Item[] = [
  { k: 'stars', z: -120, color: '#dfe5ff', pts: [[24, 40, 1.4], [58, 14, 1], [96, 52, 1.6], [128, 22, 1.1], [150, 60, 1], [176, 34, 1.5], [70, 74, 1], [292, 18, 1.2], [20, 80, 1.1]] },
  // Orion, the Mirugasirisham of the Sangam poems
  { k: 'stars', z: -110, color: '#8fd0ff', pts: [[212, 22, 2.6], [238, 26, 2.1], [221, 44, 1.9], [226, 42.5, 1.9], [231, 41, 1.9], [216, 64, 2.1], [240, 60, 2.6]] },
  { k: 'ground', y: 126, horizon: 100, colors: ['#3a2f56', '#221c3c'] },
  { k: 'palm', x: 272, y: 126, h: 74 },
  { k: 'palm', x: 297, y: 122, h: 50, z: -20 },
  { k: 'stone', x: 60, y: 124, h: 34, lit: false },
  { k: 'stone', x: 84, y: 124, h: 28, lit: false },
]

/** The club's own topic gets a picture of its own instead of a place at the end of the list. */
function TamilFeature() {
  const open = useOpen()
  const { lang, t } = useLang()
  const text = topicText(TAMIL, lang)
  return (
    <Link
      to={`/topic/${TAMIL.id}/1`}
      onClick={(e) => open(e, `/topic/${TAMIL.id}/1`, '[data-view]')}
      className="group relative flex h-full min-h-[11.5rem] flex-col overflow-hidden rounded-2xl border border-tasc/40 bg-linear-to-b from-[#0b0d24] from-30% to-[#4a2f4c] transition-[border-color,scale] duration-150 ease-snappy hover:border-tasc active:scale-[0.99]"
    >
      <span className="relative z-10 px-4 py-3">
        <span className="flex items-center justify-between gap-3">
          <span className="font-display text-xl leading-tight font-extrabold text-star">{text.title}</span>
          <ChevronRight className="h-5 w-5 shrink-0 text-tasc transition-transform duration-150 ease-snappy group-hover:translate-x-1" />
        </span>
        <span className="mt-1 block text-base leading-snug text-[#d3cfe4]">{text.tagline}</span>
      </span>
      <span className="absolute inset-x-0 bottom-0 block">
        <Stage3D viewBox={TAMIL_VIEW} className="w-full" label={t('Palm trees and standing stones under Orion', 'மிருகசீரிட விண்மீன்களின் கீழ் பனைமரங்களும் நெடுங்கற்களும்')} items={TAMIL_ITEMS} />
      </span>
    </Link>
  )
}

/** A tile named on the left, with the topic's low-poly object rising out of its right side. */
function TopicLink({ topic }: { topic: Topic }) {
  const open = useOpen()
  const { lang } = useLang()
  const text = topicText(topic, lang)
  return (
    <Link
      to={`/topic/${topic.id}/1`}
      title={text.tagline}
      onClick={(e) => open(e, `/topic/${topic.id}/1`, 'img')}
      style={{ '--accent': topic.accent } as CSSProperties}
      className="group relative flex h-full min-h-14 items-center lg:min-h-[3.4rem] overflow-hidden rounded-2xl border border-space-700/80 bg-space-900 pr-[4.2rem] pl-3.5 transition-[border-color,scale] duration-150 ease-snappy hover:border-(--accent) active:scale-[0.98]"
    >
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-l from-(--accent) to-transparent to-65% opacity-20 transition-opacity duration-200 group-hover:opacity-35" />
      <TopicPicture
        id={topic.id}
        className={`absolute top-1/2 -right-2 -translate-y-1/2 transition-[scale,rotate] duration-300 ease-snappy group-hover:scale-112 group-hover:-rotate-4 ${lang === 'ta' ? 'w-[4.3rem]' : 'w-[4.9rem]'}`}
      />
      <span className={`relative font-display leading-tight font-bold text-star ${lang === 'ta' ? 'text-[0.8125rem]' : 'text-base'}`}>{text.title}</span>
    </Link>
  )
}

function TopBar() {
  const { t } = useLang()
  return (
    <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
      <ClubBrand compact />
      <nav className="flex flex-wrap items-center gap-2 xl:gap-3" aria-label={t('Settings', 'அமைப்புகள்')}>
        <Link
          to="/glossary"
          className="rounded-full px-4 py-1.5 text-sm text-star transition-colors duration-150 ease-snappy hover:bg-space-800 pointer-coarse:inline-flex pointer-coarse:min-h-[44px] pointer-coarse:items-center"
        >
          {t('Glossary', 'கலைச்சொல் அகராதி')}
        </Link>
        <LevelToggle />
        <LanguageToggle />
      </nav>
    </div>
  )
}

function Intro() {
  const { lang, t } = useLang()
  return (
    <div className="relative z-10">
      <h1 className={`font-display font-extrabold text-balance text-star ${lang === 'ta' ? 'text-4xl leading-[1.15] lg:text-[3.25rem]' : 'text-6xl leading-[0.95] tracking-[-0.035em] lg:text-[4.25rem]'}`}>
        {t('Exploring the Universe', 'பிரபஞ்சத்தை ஆராய்வோம்')}
      </h1>
      <p className="mt-4 text-lg leading-snug max-w-[24rem] text-pretty text-dim">
        {t('A hands-on tour of astronomy for school and college students.', 'பள்ளி, கல்லூரி மாணவர்களுக்கான செயல்முறை வானியல் பயணம்.')}
      </p>
      <div className="mt-5">
        <Link
          to={START}
          className="inline-flex items-center gap-2 rounded-full bg-tasc py-3 pr-5 pl-7 text-lg font-semibold whitespace-nowrap text-space-950 transition-[scale,background-color] duration-150 ease-snappy hover:bg-[#ff8a3d] active:scale-[0.97]"
        >
          {t('Start presentation', 'விளக்கக்காட்சியைத் தொடங்கு')}
          <ChevronRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  )
}

/** Earth comes up over the edge once, when the page opens. */
function Rising({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div className={className}>
      <motion.div className="h-full w-full" initial={{ y: '14%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease: EASE_OUT }}>{children}</motion.div>
    </div>
  )
}

function Foot() {
  const { t } = useLang()
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-dim">{t('Clicker ready: press Next or Enter to begin.', 'கிளிக்கர் தயார்: தொடங்க Next அல்லது Enter அழுத்துங்கள்.')}</p>
      <DevelopedBy />
    </footer>
  )
}

export default function Home() {
  const { t } = useLang()
  const wide = useWide()
  useStartKeys()

  const outline = <h2 id="outline-title" className="sr-only">{t('Course outline', 'பாடத் திட்டம்')}</h2>

  if (wide)
    return (
      <div className="flex h-full min-h-[34rem] flex-col">
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden border-b border-space-700 px-8 pt-4">
          <Rising className="absolute right-0 bottom-0 aspect-[2/1] h-full max-h-[34.5vw]"><EarthPicture /></Rising>
          <TonightCard className="absolute right-8 bottom-4 z-10" />
          <TopBar />
          <div className="flex min-h-0 max-w-[33rem] flex-1 items-center pb-3"><Intro /></div>
        </div>
        <section className="grid shrink-0 bg-space-950/85 grid-cols-[minmax(0,1fr)_17rem] gap-2.5 px-8 pt-4" aria-labelledby="outline-title">
          {outline}
          <ol className="grid grid-cols-3 gap-2.5 xl:grid-cols-4">
            {COURSE.map((tp) => <li key={tp.id}><TopicLink topic={tp} /></li>)}
          </ol>
          <TamilFeature />
        </section>
        <div className="shrink-0 bg-space-950/85 px-8 py-3"><Foot /></div>
      </div>
    )

  return (
    <div className="h-full overflow-y-auto px-5 py-5">
      <TopBar />
      <div className="mt-8"><Intro /></div>
      <Rising className="-mx-5 mt-4 overflow-hidden border-b border-space-700"><EarthPicture /></Rising>
      <TonightCard className="mt-5 w-fit" />
      <section className="mt-5" aria-labelledby="outline-title">
        {outline}
        <ol className="grid gap-2.5 min-[480px]:grid-cols-2">
          {COURSE.map((tp) => <li key={tp.id}><TopicLink topic={tp} /></li>)}
        </ol>
        <div className="mt-2.5 h-60"><TamilFeature /></div>
      </section>
      <div className="mt-6"><Foot /></div>
    </div>
  )
}
