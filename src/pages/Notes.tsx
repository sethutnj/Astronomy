import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { DevelopedBy } from '../components/Brand'
import { ChevronLeft, ChevronRight } from '../components/Icons'
import { PageTop } from '../components/PageTop'
import { NOTES, QUIZ_NOTE, type Note } from '../data/notes'
import { concepts, findTopic, pathFrom, topicText, topics } from '../data/topics'
import { useBrightRoom } from '../hooks/useBrightRoom'
import { useLang } from '../hooks/useLang'
import { SLIDE_KEYS, openNotesChannel, type NotesMessage } from '../lib/notesChannel'
import type { Bi } from '../topics/tamil/lib'

const noteFor = (topicId: string, slideId?: string): Note | undefined => (slideId === 'quiz' ? QUIZ_NOTE : slideId ? NOTES[topicId]?.[slideId] : undefined)

/** Notes for whoever is teaching. Follows the slides when they are open in another window of this browser. */
export default function Notes() {
  const { topicId = topics[0].id, slide = '1' } = useParams()
  const { lang, t } = useLang()
  const room = useBrightRoom()
  const navigate = useNavigate()
  const [live, setLive] = useState(false)
  const sendRef = useRef<(m: NotesMessage) => void>(() => {})

  const topic = findTopic(topicId) ?? topics[0]
  const slides = topic.slides ?? []
  const index = Math.min(Math.max(Number.parseInt(slide, 10) || 1, 1), Math.max(slides.length, 1)) - 1
  const note = noteFor(topic.id, slides[index]?.id)
  const total = slides.reduce((sum, s) => sum + (noteFor(topic.id, s.id)?.minutes ?? 0), 0)
  const step = (delta: 1 | -1) => pathFrom(topic.id, index, delta)?.replace('/topic/', '/notes/')
  const [back, forward] = [step(-1), step(1)]
  const nameOf = (path?: string) => {
    const [, , id, n] = path?.split('/') ?? []
    const s = id ? findTopic(id)?.slides?.[Number(n) - 1] : undefined
    return s && t(s.title, noteFor(id, s.id)?.ta ?? 'நன்றி')
  }

  useEffect(() => {
    const channel = openNotesChannel((m) => {
      if ('at' in m) {
        setLive(true)
        navigate(`/notes/${m.at}`, { replace: true })
      } else if ('bye' in m) setLive(false)
    })
    sendRef.current = channel.send
    channel.send({ hello: true })
    return channel.close
  }, [navigate])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || !SLIDE_KEYS.includes(e.key)) return
      if (e.target instanceof Element && e.target.closest('select, input')) return
      if ((e.key === ' ' || e.key === 'Enter') && e.target instanceof Element && e.target.closest('a, button')) return
      e.preventDefault()
      if (live) return sendRef.current({ key: e.key })
      const to = ['ArrowRight', 'PageDown', ' '].includes(e.key) ? forward : ['ArrowLeft', 'PageUp'].includes(e.key) ? back : undefined
      if (to) navigate(to, { replace: true })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [live, forward, back, navigate])

  /** Moves the slides too when they are open. */
  const go = (to: string | undefined, key: string) => {
    if (live) sendRef.current({ key })
    else if (to) navigate(to, { replace: true })
  }

  const part = (label: Bi, text: Bi, className = 'text-lg text-star') => (
    <div>
      <h3 className="font-display text-base font-bold text-sun">{t(...label)}</h3>
      <p className={`mt-0.5 leading-relaxed text-pretty ${className}`}>{t(...text)}</p>
    </div>
  )

  return (
    <div className="h-dvh overflow-y-auto pb-6">
      <PageTop room={room} />
      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h1 className="font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-star">{t('Notes', 'குறிப்புகள்')}</h1>
          <p role="status" className={`text-base ${live ? 'font-semibold text-aurora' : 'text-dim'}`}>{live ? t('Following the slides', 'ஸ்லைடுகளைப் பின்தொடர்கிறது') : t('Slides are not open', 'ஸ்லைடுகள் திறக்கப்படவில்லை')}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <select value={topic.id} disabled={live} onChange={(e) => navigate(`/notes/${e.target.value}/1`, { replace: true })} aria-label={t('Topic', 'தலைப்பு')} className="min-h-[44px] max-w-full rounded-full border border-space-600 bg-space-900 px-4 text-base font-semibold text-star disabled:opacity-60">
            {[...topics, ...concepts].map((tp) => <option key={tp.id} value={tp.id}>{topicText(tp, lang).title}</option>)}
          </select>
          <ol className="flex flex-wrap gap-1.5">
            {slides.map((s, i) => (
              <li key={s.id}>
                <button type="button" disabled={live} onClick={() => navigate(`/notes/${topic.id}/${i + 1}`, { replace: true })} aria-current={i === index ? 'step' : undefined} aria-label={t(s.title, noteFor(topic.id, s.id)?.ta ?? s.title)} className={`h-10 min-w-10 rounded-full px-3 text-base font-bold tabular-nums pointer-coarse:h-[44px] pointer-coarse:min-w-[44px] ${i === index ? 'bg-sun text-space-950' : 'bg-space-800 text-star enabled:hover:bg-space-700'}`}>{i + 1}</button>
              </li>
            ))}
          </ol>
          {total > 0 && <p className="text-base text-dim">{t(`Whole topic: about ${total} minutes`, `முழுத் தலைப்பு: சுமார் ${total} நிமிடம்`)}</p>}
        </div>

        {note ? (
          <article className="mt-4 rounded-2xl border border-space-700 bg-space-900/85 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2 className="min-w-0 flex-1 font-display text-2xl leading-snug font-extrabold text-balance text-star">{t(slides[index].title, note.ta)}</h2>
              <span className="shrink-0 rounded-full bg-space-800 px-4 py-1 text-base font-bold text-star">{t(`${note.minutes} min`, `${note.minutes} நிமிடம்`)}</span>
            </div>
            <div className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-2">
              <div className="md:col-span-2">{part(['Say', 'சொல்லுங்கள்'], note.say, 'text-[1.375rem] font-semibold text-star')}</div>
              {part(['Do', 'செய்யுங்கள்'], note.show)}
              <div className="space-y-3">
                {part(['Ask', 'கேளுங்கள்'], note.ask, 'text-lg font-semibold text-star')}
                {part(['What to listen for', 'எதிர்பார்க்கும் விடை'], note.answer)}
              </div>
            </div>
          </article>
        ) : (
          <p className="mt-4 rounded-2xl border border-space-700 bg-space-900/85 p-6 text-lg text-star">{t('This slide has no notes.', 'இந்த ஸ்லைடுக்குக் குறிப்புகள் இல்லை.')}</p>
        )}

        <nav className="mt-4 flex items-center justify-between gap-4" aria-label={t('Slides', 'ஸ்லைடுகள்')}>
          <button type="button" disabled={!back} onClick={() => go(back, 'ArrowLeft')} className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-4 text-base font-semibold text-star enabled:hover:bg-space-800 disabled:opacity-30"><ChevronLeft className="h-4 w-4" />{t('Back', 'பின்செல்')}</button>
          <button type="button" disabled={!forward} onClick={() => go(forward, 'ArrowRight')} className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-full bg-star pr-3 pl-5 text-base font-semibold text-space-950 enabled:hover:bg-white disabled:opacity-30"><span className="truncate">{nameOf(forward) ?? t('Next', 'அடுத்து')}</span><ChevronRight className="h-4 w-4 shrink-0" /></button>
        </nav>

        {!live && (
          <p className="mt-5 text-base leading-relaxed text-pretty text-dim">
            {t('Read these before class, on a phone if you like. In class, press N on any slide: the notes open in a second window and follow the slides. Set the projector to “extend” the screen, not “mirror”, and keep this window on the laptop.', 'வகுப்புக்கு முன் கைபேசியில்கூட இவற்றைப் படிக்கலாம். வகுப்பில் ஏதாவது ஒரு ஸ்லைடில் N அழுத்துங்கள்: குறிப்புகள் இரண்டாவது சாளரத்தில் திறந்து ஸ்லைடுகளைப் பின்தொடரும். புரொஜெக்டரை “mirror” அல்ல, “extend” முறையில் வைத்து, இந்தச் சாளரத்தை மடிக்கணினியில் வைத்திருங்கள்.')}{' '}
            <Link to={`/topic/${topic.id}/${index + 1}`} className="font-semibold text-star underline underline-offset-4">{t('Open this slide', 'இந்த ஸ்லைடைத் திற')}</Link>
          </p>
        )}
        <DevelopedBy className="pt-6" />
      </main>
    </div>
  )
}
