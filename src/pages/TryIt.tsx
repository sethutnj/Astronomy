import { useEffect, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { DevelopedBy } from '../components/Brand'
import { FitToScreen } from '../components/FitToScreen'
import { ChevronRight } from '../components/Icons'
import { PageTop } from '../components/PageTop'
import { TopicPicture } from '../components/TopicPicture'
import { ACTIVITIES } from '../data/activities'
import { findTopic, topicText } from '../data/topics'
import { useBrightRoom } from '../hooks/useBrightRoom'
import { useLang } from '../hooks/useLang'
import { useWide } from '../hooks/useWide'

/** One thing to do at home for each topic. The clicker steps through them. */
export default function TryIt() {
  const { topicId } = useParams()
  const { lang, t } = useLang()
  const wide = useWide()
  const room = useBrightRoom()
  const toggleRoom = room.toggle
  const navigate = useNavigate()
  const topRef = useRef<HTMLDivElement>(null)
  const index = Math.max(0, ACTIVITIES.findIndex((a) => a.topic === topicId))
  const activity = ACTIVITIES[index]
  const topic = findTopic(activity.topic)!

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const to = (i: number) => navigate(`/try/${ACTIVITIES[Math.max(0, Math.min(ACTIVITIES.length - 1, i))].topic}`, { replace: true })
      if (e.key === 'PageDown' || e.key === 'ArrowRight') to(index + 1)
      else if (e.key === 'PageUp' || e.key === 'ArrowLeft') to(index - 1)
      else if (e.key === 'c' || e.key === 'C') toggleRoom()
      else if (e.key === 'h' || e.key === 'H') navigate('/')
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, navigate, toggleRoom])

  const label = 'font-display text-lg font-bold text-sun'
  const detail = (
    <article className="p-5 lg:p-7" aria-live="polite">
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <h2 className={`font-display leading-tight font-extrabold text-balance text-star ${lang === 'ta' ? 'text-2xl lg:text-[2rem]' : 'text-3xl lg:text-[2.4rem]'}`}>{t(...activity.title)}</h2>
          <p className="mt-2 text-lg text-dim">{t(...activity.time)}</p>
        </div>
        <TopicPicture id={activity.topic} className="-mt-2 w-20 shrink-0 lg:-my-3 lg:w-28" />
      </div>
      <h3 className={`mt-4 ${label}`}>{t('You need', 'தேவையானவை')}</h3>
      <p className="mt-0.5 text-xl leading-snug text-pretty text-star">{t(...activity.need)}</p>
      <h3 className={`mt-4 ${label}`}>{t('What to do', 'செய்முறை')}</h3>
      <ol className="mt-1.5 space-y-2">
        {activity.steps.map((s, i) => (
          <li key={s[0]} className="flex gap-3 text-xl leading-snug text-star">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-space-700 text-base font-bold tabular-nums">{i + 1}</span>
            <span className="min-w-0 pt-0.5 text-pretty">{t(...s)}</span>
          </li>
        ))}
      </ol>
      <h3 className={`mt-4 ${label}`}>{t('What you will find', 'என்ன தெரியும்?')}</h3>
      <p className="mt-0.5 text-xl leading-snug text-pretty text-star">{t(...activity.find)}</p>
      {activity.safety && <p className="mt-3 text-lg font-semibold text-[#ffb3a0]">{t(...activity.safety)}</p>}
      <Link to={`/topic/${activity.topic}/1`} className="mt-3 inline-flex items-center gap-1 text-lg font-semibold text-star underline-offset-4 hover:underline pointer-coarse:min-h-[44px]">{t('Open the lesson', 'பாடத்தைத் திற')}: {topicText(topic, lang).title}<ChevronRight className="h-4 w-4 shrink-0 text-tasc" /></Link>
    </article>
  )
  const list = (
    <ol className="p-2">
      {ACTIVITIES.map((a, i) => (
        <li key={a.topic}>
          <Link to={`/try/${a.topic}`} replace onClick={() => !wide && topRef.current?.scrollIntoView({ block: 'start' })} aria-current={i === index ? 'true' : undefined} className={`flex items-center gap-3 rounded-lg border px-2.5 py-1 leading-tight transition-[background-color,border-color] duration-150 ease-snappy pointer-coarse:min-h-[44px] ${i === index ? 'border-tasc/70 bg-space-800' : 'border-transparent hover:bg-space-800/70'}`}>
            <TopicPicture id={a.topic} className="w-10 shrink-0" />
            <span className={`min-w-0 font-semibold text-star ${lang === 'ta' ? 'text-base' : 'text-lg leading-tight'}`}>{t(...a.title)}</span>
          </Link>
        </li>
      ))}
    </ol>
  )
  const heading = (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h1 className="font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-star lg:text-[2.375rem]">{t('Try it at home', 'வீட்டில் செய்து பாருங்கள்')}</h1>
      <p className="text-lg text-dim">{t('One activity for each topic', 'ஒவ்வொரு தலைப்புக்கும் ஒரு செயல்முறை')}</p>
    </div>
  )

  if (wide)
    return (
      <div className="flex h-dvh flex-col overflow-hidden">
        <PageTop room={room} />
        <main className="flex min-h-0 flex-1 flex-col px-6">
          {heading}
          <div className="mt-3 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_34%] gap-4">
            <div className="min-h-0 overflow-hidden rounded-2xl border border-space-700 bg-space-900/85"><FitToScreen key={activity.topic + lang} minWidth={0} centre={false}>{detail}</FitToScreen></div>
            <div className="min-h-0 overflow-hidden rounded-2xl border border-space-700 bg-space-900/75"><FitToScreen minWidth={0} centre={false}>{list}</FitToScreen></div>
          </div>
        </main>
        <footer className="shrink-0 px-6 py-3"><DevelopedBy /></footer>
      </div>
    )
  return (
    <div className="h-full overflow-y-auto pb-6">
      <div ref={topRef}><PageTop room={room} /></div>
      <main className="space-y-4 px-4">
        {heading}
        <div className="rounded-2xl border border-space-700 bg-space-900/85">{detail}</div>
        <div className="rounded-2xl border border-space-700 bg-space-900/75">{list}</div>
        <DevelopedBy className="pt-2" />
      </main>
    </div>
  )
}
