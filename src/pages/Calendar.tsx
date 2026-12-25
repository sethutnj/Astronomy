import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DevelopedBy } from '../components/Brand'
import { EventPicture } from '../components/EventPicture'
import { FitToScreen } from '../components/FitToScreen'
import { ChevronRight } from '../components/Icons'
import { PageTop } from '../components/PageTop'
import { StageFit } from '../components/StageFit'
import { FULL_MOONS, SKY_EVENTS, SKY_YEAR, countdown, daysTo, longDate, nextEvent, shortDate, type SkyEvent } from '../data/skyEvents'
import { topics } from '../data/topics'
import { useBrightRoom } from '../hooks/useBrightRoom'
import { useLang } from '../hooks/useLang'
import { useNow } from '../hooks/useNow'
import { useWide } from '../hooks/useWide'

/** The address of the slide that explains an event. */
function lessonPath({ lesson }: SkyEvent) {
  if (!lesson) return null
  const index = topics.find((tp) => tp.id === lesson[0])?.slides?.findIndex((s) => s.id === lesson[1]) ?? -1
  return index < 0 ? null : `/topic/${lesson[0]}/${index + 1}`
}

/** The year's sky events over Thanjavur. Opens on the next one; the clicker steps through the rest. */
export default function Calendar() {
  const { lang, t } = useLang()
  const wide = useWide()
  const room = useBrightRoom()
  const toggleRoom = room.toggle
  const navigate = useNavigate()
  const now = useNow()
  const next = nextEvent(now)
  const [picked, setPicked] = useState<SkyEvent | null>(null)
  const event = picked ?? next ?? SKY_EVENTS[0]
  const index = SKY_EVENTS.indexOf(event)
  const topRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'PageDown' || e.key === 'ArrowRight') setPicked(SKY_EVENTS[Math.min(index + 1, SKY_EVENTS.length - 1)])
      else if (e.key === 'PageUp' || e.key === 'ArrowLeft') setPicked(SKY_EVENTS[Math.max(index - 1, 0)])
      else if (e.key === 'c' || e.key === 'C') toggleRoom()
      else if (e.key === 'h' || e.key === 'H') navigate('/')
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, navigate, toggleRoom])

  const pick = (e: SkyEvent) => {
    setPicked(e)
    // On phones the picture is above the list, out of sight
    if (!wide) topRef.current?.scrollIntoView({ block: 'start' })
  }

  const lesson = lessonPath(event)
  const days = daysTo(event, now)
  const details = (
    <div className="px-4 py-3 lg:px-5" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <h2 className={`font-display leading-tight font-extrabold text-star ${lang === 'ta' ? 'text-2xl lg:text-[1.7rem]' : 'text-3xl lg:text-[2rem]'}`}>{t(...event.title)}</h2>
        <span className={`rounded-full px-4 py-1 text-lg font-bold whitespace-nowrap tabular-nums ${days < 0 ? 'bg-space-800 text-dim' : 'bg-sun text-space-950'}`}>{t(...countdown(days))}</span>
      </div>
      <p className="mt-1 text-lg font-semibold text-sun lg:text-xl">{longDate(event.at, lang)}, {t(...event.when)}</p>
      <p className="mt-1.5 text-lg leading-snug text-pretty text-star lg:min-h-[2lh]">{t(...event.how)}</p>
      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 lg:min-h-8">
        <p className={`text-base leading-snug ${event.warn ? 'font-semibold text-[#ffb3a0]' : 'text-dim'}`}>{event.warn ? t(...event.warn) : t('You can see it with your eyes alone.', 'வெறும் கண்ணாலேயே பார்க்கலாம்.')}</p>
        {lesson && (
          <Link to={lesson} className="inline-flex items-center gap-1 rounded-full text-base font-semibold whitespace-nowrap text-star underline-offset-4 hover:underline pointer-coarse:min-h-[44px]">
            {t('Open the lesson', 'பாடத்தைத் திற')}<ChevronRight className="h-4 w-4 text-tasc" />
          </Link>
        )}
      </div>
    </div>
  )

  const list = (
    <div className="p-2">
      <ol>
        {SKY_EVENTS.map((e) => {
          const on = e === event
          const over = daysTo(e, now) < 0
          return (
            <li key={e.id}>
              <button type="button" aria-pressed={on} onClick={() => pick(e)} className={`grid w-full grid-cols-[4.6rem_minmax(0,1fr)_auto] items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left leading-tight transition-[background-color,border-color] duration-150 ease-snappy pointer-coarse:min-h-[44px] ${on ? 'border-tasc/70 bg-space-800' : 'border-transparent hover:bg-space-800/70'}`}>
                <span className={`font-display text-base font-bold whitespace-nowrap tabular-nums ${over ? 'text-dim' : 'text-sun'}`}>{shortDate(e.at, lang)}</span>
                <span className={`font-semibold ${lang === 'ta' ? 'text-base' : 'text-lg leading-tight'} ${over ? 'text-dim' : 'text-star'}`}>{t(...e.title)}</span>
                {e === next && <span className="rounded-full bg-sun px-2.5 py-0.5 text-sm font-bold text-space-950">{t('Next', 'அடுத்து')}</span>}
              </button>
            </li>
          )
        })}
      </ol>
      <div className="mx-2.5 mt-2 border-t border-space-700 pt-2 pb-1">
        <h2 className="font-display text-base font-bold text-star">{t('Full Moons', 'முழு நிலா நாட்கள்')}</h2>
        <ul className="mt-1 grid grid-cols-4 gap-x-2 gap-y-0.5 text-[0.9375rem] text-dim tabular-nums">
          {FULL_MOONS.map((ms) => <li key={ms} className="whitespace-nowrap">{shortDate(ms, lang)}</li>)}
        </ul>
      </div>
    </div>
  )

  const picture = <EventPicture event={event} />
  const top = <PageTop room={room} />
  const heading = (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h1 className="font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-star lg:text-[2.375rem]">{t(`Sky calendar ${SKY_YEAR}`, `வான நாட்காட்டி ${SKY_YEAR}`)}</h1>
      <p className="text-lg text-dim">{t('As seen from Thanjavur', 'தஞ்சாவூரிலிருந்து தெரிபவை')}</p>
    </div>
  )

  if (wide)
    return (
      <div className="flex h-dvh flex-col overflow-hidden">
        {top}
        <main className="flex min-h-0 flex-1 flex-col px-6">
          {heading}
          <div className="mt-3 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_36%] gap-4">
            <div className="stage flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-space-700 bg-[#03040b]">
              <div className="min-h-0 flex-1 p-2"><StageFit>{picture}</StageFit></div>
              <div className="shrink-0 border-t border-space-700">{details}</div>
            </div>
            <div className="min-h-0 overflow-hidden rounded-2xl border border-space-700 bg-space-900/75">
              <FitToScreen minWidth={0} centre={false}>{list}</FitToScreen>
            </div>
          </div>
        </main>
        <footer className="shrink-0 px-6 py-3"><DevelopedBy /></footer>
      </div>
    )
  return (
    <div className="h-full overflow-y-auto pb-6">
      <div ref={topRef}>{top}</div>
      <main className="space-y-4 px-4">
        {heading}
        <div className="-mx-4 border-y border-space-700 bg-[#03040b]">{picture}{details}</div>
        <div className="rounded-2xl border border-space-700 bg-space-900/75">{list}</div>
        <DevelopedBy className="pt-2" />
      </main>
    </div>
  )
}
