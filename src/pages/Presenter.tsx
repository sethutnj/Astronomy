import { motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { CLUB_NAME, ClubBrand, DevelopedBy } from '../components/Brand'
import { ComingSoon } from '../components/ComingSoon'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { FitToScreen } from '../components/FitToScreen'
import { ChevronLeft, ChevronRight, Expand, Grid, Keyboard, Shrink } from '../components/Icons'
import { LanguageToggle } from '../components/LanguageToggle'
import { LevelToggle } from '../components/LevelToggle'
import { ShortcutsDialog } from '../components/ShortcutsDialog'
import { RoomToggle } from '../components/RoomToggle'
import { TopicPicture } from '../components/TopicPicture'
import { SlideKeysContext, type SlideKeys } from '../context/slide-keys'
import { closing, deckOf, findTopic, isConcept, pathFrom, slideCount, topicText } from '../data/topics'
import { useBrightRoom } from '../hooks/useBrightRoom'
import { useFullscreen } from '../hooks/useFullscreen'
import { useLang } from '../hooks/useLang'
import { useLevel } from '../hooks/useLevel'
import { EASE_OUT } from '../lib/motion'
import { openNotesChannel, openNotesWindow } from '../lib/notesChannel'
import { MoonScene } from '../topics/closing/MoonScene'

/** Keys typed into form controls (e.g. arrow keys on a slider) must not change slides. */
function isEditable(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement
  )
}

/** True after the pointer has been still for a few seconds while `active` (fullscreen). */
function usePointerIdle(active: boolean, ms = 2500) {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    if (!active) return
    let timer = window.setTimeout(() => setIdle(true), ms)
    const wake = () => {
      setIdle(false)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setIdle(true), ms)
    }
    window.addEventListener('pointermove', wake)
    window.addEventListener('pointerdown', wake)
    return () => {
      // Start visible next time fullscreen is entered.
      setIdle(false)
      window.clearTimeout(timer)
      window.removeEventListener('pointermove', wake)
      window.removeEventListener('pointerdown', wake)
    }
  }, [active, ms])
  return active && idle
}

/** Swipes that start on a draggable demo (canvas, slider, drag area) belong to the demo, not to navigation. */
function swipeAllowed(target: EventTarget | null) {
  return !(target instanceof Element && target.closest('canvas, input, textarea, .touch-none'))
}

export default function Presenter() {
  const { topicId = '', slide = '1' } = useParams()
  const navigate = useNavigate()
  const { level, toggle: toggleLevel } = useLevel()
  const { lang, t } = useLang()
  const fullscreen = useFullscreen()
  const room = useBrightRoom(topicId !== closing.id)
  const toggleRoom = room.toggle
  const [showHelp, setShowHelp] = useState(false)
  const [dir, setDir] = useState(1)
  const touchStart = useRef<{ x: number; y: number; t: number } | null>(null)
  const slideKeys = useRef<SlideKeys>({})
  const idle = usePointerIdle(fullscreen.isFullscreen)
  // Hidden but still in place, so the slide never jumps or rescales; focus or hover brings it back.
  // Fades out slowly when idle, comes back fast the moment the pointer moves.
  const chromeClass = idle ? 'opacity-0 duration-700 focus-within:opacity-100 focus-within:duration-150 hover:opacity-100 hover:duration-150' : 'duration-150'

  const topic = findTopic(topicId)
  const total = topic ? slideCount(topic) : 1
  const index = Math.min(Math.max(Number.parseInt(slide, 10) || 1, 1), total) - 1
  const deck = deckOf(topicId)
  const pos = deck.findIndex((d) => d.topicId === topicId && d.index === index)
  const prevStop = deck[pos - 1]
  const nextStop = deck[pos + 1]
  const nextTopic = nextStop && nextStop.topicId !== topicId ? findTopic(nextStop.topicId) : undefined

  const go = useCallback(
    (delta: 1 | -1) => {
      const to = pathFrom(topicId, index, delta)
      if (!to) return
      setDir(delta)
      navigate(to)
    },
    [topicId, index, navigate],
  )

  useEffect(() => {
    // The clicker's "next" goes to the slide first (a quiz steps through its questions), then the deck.
    const forward = () => {
      if (!slideKeys.current.next?.()) go(1)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isEditable(e.target)) return
      if (showHelp) {
        if (e.key === 'Escape' || e.key === '?') setShowHelp(false)
        return
      }
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault()
          forward()
          break
        case ' ':
          if (e.target instanceof HTMLButtonElement) return
          e.preventDefault()
          forward()
          break
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault()
          go(-1)
          break
        case 'f':
        case 'F':
          fullscreen.toggle()
          break
        case 'l':
        case 'L':
          toggleLevel()
          break
        // Not B: many clickers send B for their "black screen" button.
        case 'c':
        case 'C':
          toggleRoom()
          break
        case 'n':
        case 'N':
          openNotesWindow(topicId, index + 1)
          break
        case '?':
          setShowHelp(true)
          break
        // Esc is left alone: it is how a lecturer leaves fullscreen, and must never leave the slide.
        case 't':
        case 'T':
          setDir(1)
          navigate(`/topic/${closing.id}/1`)
          break
        case 'h':
        case 'H':
          navigate('/')
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, fullscreen, toggleLevel, toggleRoom, navigate, showHelp, topicId, index])

  // Tells the notes window where the slides are, and takes clicker keys pressed there
  useEffect(() => {
    const channel = openNotesChannel((m) => {
      if ('hello' in m) channel.send({ at: `${topicId}/${index + 1}` })
      else if ('key' in m) window.dispatchEvent(new KeyboardEvent('keydown', { key: m.key, cancelable: true }))
    })
    channel.send({ at: `${topicId}/${index + 1}` })
    const bye = () => channel.send({ bye: true })
    window.addEventListener('pagehide', bye)
    return () => {
      window.removeEventListener('pagehide', bye)
      bye()
      channel.close()
    }
  }, [topicId, index])

  if (!topic) return <Navigate to="/" replace />
  if (String(index + 1) !== slide) return <Navigate to={`/topic/${topic.id}/${index + 1}`} replace />

  const current = topic.slides?.[index]
  const SlideComponent = current?.Component
  const story = isConcept(topicId)
  const inCourse = topic !== closing && !story
  const overall = (pos + 1) / deck.length

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      {topic === closing && <MoonScene />}
      {/* Whole-presentation progress */}
      <div className="h-1 w-full bg-space-800" aria-hidden="true">
        <motion.div
          className="h-full w-full origin-left"
          style={{ background: topic.accent }}
          initial={false}
          animate={{ scaleX: overall }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
        />
      </div>

      {/* Chrome fades away in fullscreen while the pointer is still, and returns as soon as it moves. */}
      <header className={`flex shrink-0 items-center gap-3 px-3 py-2.5 transition-opacity ease-snappy sm:gap-4 sm:px-6 ${chromeClass}`}>
        {/* The last slide carries the club's full name, as the home page does */}
        {topic === closing ? <div className="min-w-0 flex-1 sm:pt-2 lg:pl-10"><ClubBrand compact /></div> : (<>
        <Link to="/" className="grid shrink-0 place-items-center rounded-lg pointer-coarse:min-h-[44px] pointer-coarse:min-w-[44px]" title={CLUB_NAME} aria-label={`${CLUB_NAME}: ${t('all topics', 'அனைத்துத் தலைப்புகள்')}`}>
          <img src={`${import.meta.env.BASE_URL}tasc-logo.png`} alt="" width={48} height={42} className="h-8 w-auto" />
        </Link>

        <nav aria-label={t('Where you are', 'நீங்கள் இருக்கும் இடம்')} className="flex min-w-0 flex-1 items-center gap-2 text-sm">
          <Link
            to={story ? '/concept' : '/'}
            title={story ? t('All stories', 'அனைத்துக் கதைகள்') : `${t('All topics', 'அனைத்துத் தலைப்புகள்')} (H)`}
            className={`shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-dim transition-colors duration-150 ease-snappy hover:bg-space-800 hover:text-star ${story ? 'flex pointer-coarse:min-h-[44px]' : 'hidden sm:flex'}`}
          >
            <Grid className="h-4 w-4" />
            {story ? t('Stone and Sky', 'கல்லும் வானமும்') : t('Topics', 'தலைப்புகள்')}
          </Link>
          <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-dim/60 sm:block" />
          <span className="flex min-w-0 items-center gap-2.5">
            {inCourse && <TopicPicture id={topic.id} className="-my-1 w-9 shrink-0" />}
            <span className="truncate font-display text-base font-bold text-star">{topicText(topic, lang).title}</span>
          </span>
        </nav>
        </>)}

        {/* One toolbar for every setting, instead of a row of separate pills. */}
        <div className="flex shrink-0 items-center gap-1.5">
          {/* A Stone and Sky story and the thank-you slide read the same at both levels */}
          {inCourse && <span className="hidden sm:contents">
            <LevelToggle />
          </span>}
          {/* Phones have no room for both level buttons: one button shows the level and switches it. */}
          {inCourse && <button
            type="button"
            onClick={toggleLevel}
            className="min-h-[38px] rounded-full bg-space-800/90 px-3 text-xs font-semibold text-star sm:hidden"
            aria-label={`${t('Explanation level', 'விளக்க நிலை')}: ${level === 'advanced' ? t('Advanced', 'மேம்பட்ட') : t('Basic', 'அடிப்படை')}. ${t('Tap to switch', 'மாற்றத் தட்டவும்')}`}
          >
            {level === 'advanced' ? t('Advanced', 'மேம்பட்ட') : t('Basic', 'அடிப்படை')}
          </button>}
          <LanguageToggle />
          {topic !== closing && <RoomToggle bright={room.bright} onToggle={room.toggle} className="hidden lg:block" />}
          <button
            type="button"
            onClick={() => setShowHelp(true)}
            className="hidden rounded-full p-2 text-dim transition-colors duration-150 ease-snappy hover:bg-space-800 hover:text-star sm:block"
            title={`${t('Keyboard shortcuts', 'விசைப்பலகை குறுக்குவழிகள்')} (?)`}
            aria-label={t('Keyboard shortcuts', 'விசைப்பலகை குறுக்குவழிகள்')}
          >
            <Keyboard className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={fullscreen.toggle}
            className="hidden rounded-full p-2 text-dim sm:block transition-colors duration-150 ease-snappy hover:bg-space-800 hover:text-star"
            title={`${t('Fullscreen', 'முழுத்திரை')} (F)`}
            aria-label={fullscreen.isFullscreen ? t('Exit fullscreen', 'முழுத்திரையிலிருந்து வெளியேறு') : t('Enter fullscreen', 'முழுத்திரைக்குச் செல்')}
          >
            {fullscreen.isFullscreen ? <Shrink className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main
        className="relative min-h-0 flex-1 overflow-hidden px-4 py-2 sm:px-6"
        onTouchStart={(e) => {
          const t = e.touches[0]
          touchStart.current = e.touches.length === 1 && swipeAllowed(e.target) ? { x: t.clientX, y: t.clientY, t: performance.now() } : null
        }}
        onTouchEnd={(e) => {
          const start = touchStart.current
          touchStart.current = null
          if (!start) return
          const t = e.changedTouches[0]
          const dx = t.clientX - start.x
          const dy = t.clientY - start.y
          // A quick, clearly horizontal swipe changes slide; vertical moves are left for scrolling.
          if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy) && performance.now() - start.t < 600) go(dx < 0 ? 1 : -1)
        }}
      >
        {/* Slide changes come from a clicker or arrow key dozens of times a lecture, so the new
            slide appears at once and only settles in briefly (no waiting for the old one to leave). */}
        <motion.section
            key={`${topic.id}/${index}`}
            initial={{ opacity: 0, x: dir * 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="h-full w-full"
            aria-label={current ? t(current.title, `${topicText(topic, lang).title} ${index + 1}`) : topicText(topic, lang).title}
          >
            <FitToScreen>
              <div className="content-glass px-4 py-4 sm:px-6 sm:py-5">
                <SlideKeysContext.Provider value={slideKeys}>
                  {/* A slide that fails shows a message in place; the header, footer and keys keep working. */}
                  <ErrorBoundary key={`${topic.id}/${index}`} fallback={<SlideError />}>
                    {SlideComponent ? <SlideComponent /> : <ComingSoon topic={topic} />}
                  </ErrorBoundary>
                </SlideKeysContext.Provider>
              </div>
            </FitToScreen>
          </motion.section>
      </main>

      {/* The thank-you slide ends the deck: no footer, just room for the Moon below. */}
      {topic === closing ? <div className="h-[12.5rem] shrink-0 lg:h-[5vh]" /> : (
      <footer className={`grid shrink-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 pt-1 pb-3 transition-opacity ease-snappy sm:gap-6 sm:px-6 ${chromeClass}`}>
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={!prevStop}
          className="flex h-10 items-center gap-1.5 rounded-full pr-4 pl-3 pointer-coarse:h-[44px] text-sm font-medium text-dim transition-[color,background-color,transform] duration-150 ease-snappy enabled:hover:bg-space-800 enabled:hover:text-star enabled:active:scale-[0.97] disabled:opacity-30"
          aria-label={t('Previous slide', 'முந்தைய ஸ்லைடு')}
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">{t('Back', 'பின்செல்')}</span>
        </button>

        {/* Where we are in this topic: one segment per slide, plus the number for the back row. */}
        <div className="flex min-w-0 items-center justify-center gap-4">
          {/* On a phone the counter alone shows position: Back and Next do the moving. */}
          <div className="hidden items-center gap-1 sm:flex">
            {Array.from({ length: total }, (_, i) => (
              <Link
                key={i}
                to={`/topic/${topic.id}/${i + 1}`}
                onClick={() => setDir(i >= index ? 1 : -1)}
                aria-label={`${t('Go to slide', 'ஸ்லைடுக்குச் செல்')} ${i + 1}`}
                aria-current={i === index ? 'step' : undefined}
                className="group grid h-6 place-items-center pointer-coarse:h-[44px] pointer-coarse:min-w-[44px]"
              >
                <span
                  className="block h-1.5 rounded-full transition-[width,background-color,opacity] duration-200 ease-snappy group-hover:opacity-100"
                  style={{
                    width: i === index ? 36 : 20,
                    background: i <= index ? topic.accent : 'var(--color-dim)',
                    opacity: i === index ? 1 : i < index ? 0.55 : 0.4,
                  }}
                />
              </Link>
            ))}
          </div>
          <span className="shrink-0 text-sm text-dim tabular-nums" aria-hidden="true">
            <span className="font-semibold text-star">{index + 1}</span> / {total}
          </span>
          <span className="hidden h-4 w-px bg-space-700 xl:block" aria-hidden="true" />
          <DevelopedBy className="hidden text-xs! font-semibold! text-dim! xl:block" />
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          disabled={!nextStop}
          className="flex h-10 max-w-[42vw] items-center pointer-coarse:h-[44px] gap-2 rounded-full bg-star pr-3 pl-5 text-sm font-semibold text-space-950 shadow-[0_6px_18px_-10px_rgba(245,243,231,0.6)] transition-[background-color,transform] duration-150 ease-snappy enabled:hover:bg-white enabled:active:scale-[0.97] disabled:bg-space-800 disabled:text-dim disabled:shadow-none"
          aria-label={nextTopic ? `${t('Next topic', 'அடுத்த தலைப்பு')}: ${topicText(nextTopic, lang).title}` : t('Next slide', 'அடுத்த ஸ்லைடு')}
        >
          <span className="hidden truncate sm:inline">
            {nextTopic ? (
              <>
                {nextTopic !== closing && <span className="font-medium opacity-60">{t('Next topic', 'அடுத்த தலைப்பு')} · </span>}
                {topicText(nextTopic, lang).title}
              </>
            ) : (
              t('Next', 'அடுத்து')
            )}
          </span>
          <ChevronRight className="h-4 w-4 shrink-0" />
        </button>
      </footer>)}

      <ShortcutsDialog open={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  )
}

function SlideError() {
  const { t } = useLang()
  return (
    <div className="mx-auto max-w-2xl py-16 text-center">
      <h1 className="font-display text-3xl font-bold text-balance">{t('This slide could not be shown', 'இந்த ஸ்லைடைக் காட்ட முடியவில்லை')}</h1>
      <p className="mt-4 text-xl text-pretty text-dim">
        {t('Press → to carry on with the next slide, or reload the page to try again.', 'அடுத்த ஸ்லைடுக்குச் செல்ல → அழுத்துங்கள், அல்லது மீண்டும் முயல பக்கத்தை மீளேற்றுங்கள்.')}
      </p>
    </div>
  )
}
