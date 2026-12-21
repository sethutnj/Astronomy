import { Loupe } from '@lucasmarkes/hairline/react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CLUB_NAME, DevelopedBy } from '../components/Brand'
import { ChevronLeft, ChevronRight } from '../components/Icons'
import { LanguageToggle } from '../components/LanguageToggle'
import { RoomToggle } from '../components/RoomToggle'
import { TopicPicture } from '../components/TopicPicture'
import { glossary, type GlossaryId } from '../data/glossary'
import { glossaryTa } from '../data/glossary.ta'
import { GLOSSARY_LINKS } from '../data/glossaryLinks'
import { topicText, topics } from '../data/topics'
import { useBrightRoom } from '../hooks/useBrightRoom'
import { useLang } from '../hooks/useLang'

const IDS = Object.keys(glossary) as GlossaryId[]
const ENTRIES = {
  en: IDS.map((id) => ({ id, ...glossary[id] })).sort((a, b) => a.term.localeCompare(b.term)),
  ta: IDS.map((id) => ({ id, ...glossaryTa[id] })).sort((a, b) => a.term.localeCompare(b.term, 'ta')),
}
const TOPICS = topics.map((topic) => ({ topic, count: IDS.filter((id) => GLOSSARY_LINKS[id][0] === topic.id).length })).filter((x) => x.count > 0)

export default function Glossary() {
  const [query, setQuery] = useState('')
  const [only, setOnly] = useState<string | null>(null)
  const { lang, t } = useLang()
  const room = useBrightRoom()
  const toggleRoom = room.toggle
  const navigate = useNavigate()
  const q = query.trim().toLowerCase()
  const entries = ENTRIES[lang]
  // Searching looks through every topic
  const shown = q ? entries.filter((e) => e.term.toLowerCase().includes(q) || e.definition.toLowerCase().includes(q)) : entries.filter((e) => !only || GLOSSARY_LINKS[e.id][0] === only)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target instanceof HTMLInputElement) return
      if (e.key === 'h' || e.key === 'H') navigate('/')
      if (e.key === 'c' || e.key === 'C') toggleRoom()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, toggleRoom])

  const choice = (id: string | null, label: string, count: number) => {
    const on = !q && only === id
    return (
      <button key={label} type="button" aria-pressed={on} onClick={() => { setOnly(id); setQuery('') }} className={`flex shrink-0 items-center gap-2.5 rounded-xl px-2.5 py-1 text-left whitespace-nowrap transition-colors duration-150 ease-snappy lg:w-full lg:whitespace-normal ${on ? 'bg-space-700 text-star' : 'text-dim hover:bg-space-800 hover:text-star'}`}>
        {id && <TopicPicture id={id} className="w-8 shrink-0" />}
        <span className={`flex-1 font-display leading-tight font-bold ${id ? '' : 'py-1.5'} ${lang === 'ta' ? 'text-[0.8125rem]' : 'text-[0.9375rem]'}`}>{label}</span>
        <span className="text-sm tabular-nums opacity-80">{count}</span>
      </button>
    )
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex shrink-0 items-center justify-between gap-4 px-3 py-2.5 sm:px-6">
        <Link to="/" className="flex items-center gap-3 rounded-full pr-3 text-sm text-dim transition-colors duration-150 ease-snappy hover:text-star" aria-label={`${CLUB_NAME}: ${t('all topics', 'அனைத்துத் தலைப்புகள்')}`}>
          <img src={`${import.meta.env.BASE_URL}tasc-logo.png`} alt="" width={48} height={42} className="h-8 w-auto" />
          <ChevronLeft className="h-4 w-4" />
          {t('Topics', 'தலைப்புகள்')}
        </Link>
        <div className="flex items-center gap-1.5">
          <LanguageToggle />
          <RoomToggle bright={room.bright} onToggle={room.toggle} className="hidden lg:block" />
        </div>
      </header>

      <div className="flex shrink-0 flex-wrap items-end justify-between gap-x-10 gap-y-3 px-4 sm:px-6">
        <h1 className="font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-star lg:text-[2.375rem]">{t('Glossary', 'கலைச்சொல் அகராதி')}</h1>
        <div className="relative w-full sm:w-96">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Search all words', 'எல்லாச் சொற்களிலும் தேடு')}
            aria-label={t('Search the glossary', 'அகராதியில் தேடு')}
            className="w-full rounded-full border border-space-600 bg-space-900/80 py-2.5 pr-20 pl-5 text-lg text-star outline-none transition-colors duration-150 ease-snappy placeholder:text-dim focus:border-tasc [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full px-3 py-1 text-sm text-dim hover:bg-space-800 hover:text-star" aria-label={t('Clear search', 'தேடலை அழி')}>
              {t('Clear', 'அழி')}
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col gap-4 px-4 sm:px-6 lg:flex-row">
        <nav aria-label={t('Words by topic', 'தலைப்பு வாரியாகச் சொற்கள்')} className="flex shrink-0 gap-1 overflow-auto pb-1 lg:w-[17rem] lg:flex-col lg:pb-0">
          {choice(null, t('All words', 'எல்லாச் சொற்கள்'), entries.length)}
          {TOPICS.map(({ topic, count }) => choice(topic.id, topicText(topic, lang).title, count))}
        </nav>
        {/* The page itself never scrolls; only this list does. */}
        <div key={only ?? 'all'} className="min-h-0 flex-1 overflow-y-auto rounded-2xl border border-space-700 bg-space-900/75 px-5">
          <dl className="grid gap-x-10 xl:grid-cols-2">
            {shown.map((e) => {
              const [topic, slide] = GLOSSARY_LINKS[e.id]
              return (
                <div key={e.id} className="flex gap-4 border-b border-space-700/80 py-4">
                  <TopicPicture id={topic} className="mt-0.5 h-12 w-12 shrink-0" />
                  <div className="min-w-0">
                    <dt className="font-display text-xl leading-snug font-bold text-star">{e.term}</dt>
                    <dd className="mt-0.5 text-[1.0625rem] leading-snug text-pretty text-dim">{e.definition}</dd>
                    <dd className="mt-1.5">
                      <Link to={`/topic/${topic}/${slide}`} className="inline-flex items-center gap-1 text-[0.9375rem] font-semibold text-tasc hover:underline" aria-label={`${t('See the slide', 'ஸ்லைடைப் பார்')}: ${e.term}`}>
                        {t('See the slide', 'ஸ்லைடைப் பார்')}
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </dd>
                  </div>
                </div>
              )
            })}
          </dl>
          {shown.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-x-12 gap-y-2 text-center sm:flex-row sm:text-left">
              <div className="tasc-hairline -my-3 w-40 shrink-0 sm:my-0 sm:w-60 lg:w-64">
                <Loupe play intensity={0.6} theme="dark" label={t('A magnifying glass sliding over an empty page', 'வெற்றுத் தாளின் மேல் நகரும் உருப்பெருக்கிக் கண்ணாடி')} />
              </div>
              <div className="max-w-[36ch] min-w-0">
                <p role="status" className="font-display text-2xl leading-snug font-bold text-balance wrap-anywhere text-star">
                  {t(`No terms match “${query.trim()}”.`, `“${query.trim()}” என்பதற்குப் பொருந்தும் சொற்கள் இல்லை.`)}
                </p>
                <p className="mt-2 text-lg text-pretty text-dim">
                  {t('Check the spelling, or try a shorter word.', 'எழுத்துப்பிழை உள்ளதா எனப் பாருங்கள், அல்லது சிறிய சொல்லை முயலுங்கள்.')}
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-4 rounded-full border border-space-600 bg-space-900/80 px-5 py-2 text-base font-medium text-star hover:border-nebula"
                >
                  {t('Show all terms', 'எல்லாச் சொற்களையும் காட்டு')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <footer className="flex shrink-0 justify-end px-4 py-3 sm:px-6"><DevelopedBy /></footer>
    </div>
  )
}
