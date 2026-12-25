import { useEffect, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CLUB_NAME, DevelopedBy } from '../components/Brand'
import { ChevronLeft, ChevronRight } from '../components/Icons'
import { LanguageToggle } from '../components/LanguageToggle'
import { concepts, topicText } from '../data/topics'
import { useLang } from '../hooks/useLang'
import { DawnArt, Stone, type View } from '../topics/concept/DawnScene'
import { GREATEST, moonAt } from '../topics/takkolam/art'
import { Vimana } from '../topics/concept/Vimana'

const VIEW: View = [800, 300, 720, 420]

/** The picture on each story's card, from its own title slide. */
const PICTURES: Record<string, ReactNode> = {
  'solstice-sunrise': (
    <DawnArt light={0.85} sun={{ x: 1150, up: 18 }} view={VIEW}>
      <Stone x={1000} y={680} h={215} kind={0} lit={0.4} />
      <Stone x={1310} y={690} h={240} kind={2} lit={0.4} />
    </DawnArt>
  ),
  'takkolam-eclipse': (
    <DawnArt light={0.95} sun={{ x: 1060, up: 130, r: 72, moon: moonAt(GREATEST).moon }} view={VIEW}>
      <Vimana x={1270} y={622} h={235} />
    </DawnArt>
  ),
}

/** Stone and Sky: old stones whose claims about the sky are checked with astronomy. Each card opens its own slides. */
export default function Concept() {
  const { lang, t } = useLang()
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'h' || e.key === 'H') navigate('/')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <header className="flex shrink-0 items-center justify-between gap-4 px-3 py-2.5 sm:px-6">
        <Link to="/" className="flex items-center gap-3 rounded-full pr-3 text-sm text-dim transition-colors duration-150 ease-snappy hover:text-star" aria-label={`${CLUB_NAME}: ${t('all topics', 'அனைத்துத் தலைப்புகள்')}`}>
          <img src={`${import.meta.env.BASE_URL}tasc-logo.png`} alt="" width={48} height={42} className="h-8 w-auto" />
          <ChevronLeft className="h-4 w-4" />
          {t('Topics', 'தலைப்புகள்')}
        </Link>
        <LanguageToggle />
      </header>

      <main className="flex flex-1 flex-col px-4 pb-4 sm:px-6 lg:min-h-0">
        <h1 className="font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-star lg:text-[2.375rem]">{t('Stone and Sky', 'கல்லும் வானமும்')}</h1>
        <p className="mt-2 text-lg leading-snug text-dim">{t('An old stone says something about the sky. We check it with astronomy.', 'ஒரு பழங்காலக் கல் வானத்தைப் பற்றி ஒன்று சொல்கிறது. அது சரியா என்று வானியலால் சோதிப்போம்.')}</p>
        <ul className="mt-5 grid gap-5 lg:min-h-0 lg:flex-1 lg:grid-cols-2">
          {concepts.map((c) => {
            const text = topicText(c, lang)
            return (
              <li key={c.id} className="lg:min-h-0">
                <Link to={`/topic/${c.id}/1`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-space-700 bg-space-900 transition-[border-color,scale] duration-150 ease-snappy hover:border-sun active:scale-[0.99]">
                  <svg viewBox={VIEW.join(' ')} preserveAspectRatio="xMidYMax slice" className="aspect-[12/7] w-full lg:aspect-auto lg:min-h-0 lg:flex-1" aria-hidden="true">{PICTURES[c.id]}</svg>
                  <span className="flex shrink-0 items-center justify-between gap-4 px-5 py-4">
                    <span className="min-w-0">
                      <span className={`block font-display leading-snug font-extrabold text-star ${lang === 'ta' ? 'text-xl lg:text-2xl' : 'text-2xl lg:text-[1.75rem]'}`}>{text.title}</span>
                      <span className="mt-1 block text-base leading-snug text-pretty text-dim lg:min-h-[2lh]">{text.tagline}</span>
                      <span className="mt-1 block text-sm font-semibold text-sun">{t('What the stone says, what the sky shows, how we know', 'கல் சொல்வது, வானம் காட்டுவது, எப்படித் தெரியும்')}</span>
                    </span>
                    <ChevronRight className="h-6 w-6 shrink-0 text-sun transition-transform duration-150 ease-snappy group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <footer className="mt-4 flex shrink-0 justify-end"><DevelopedBy /></footer>
      </main>
    </div>
  )
}
