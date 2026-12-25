import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSlideNext } from '../context/slide-keys'
import { hasActivity } from '../data/activities'
import type { Question } from '../data/quizzes'
import type { quizzesTa } from '../data/quizzes.ta'
import { useLang } from '../hooks/useLang'
import { useLevel } from '../hooks/useLevel'
import { useWide } from '../hooks/useWide'
import { EASE_OUT, SPRING_SOFT } from '../lib/motion'
import { Callout } from './DemoSlide'
import { FitToScreen } from './FitToScreen'
import { ChevronRight } from './Icons'
import type { Item } from './lowpoly/items'
import { Stage3D } from './lowpoly/Stage3D'

const LETTERS = ['A', 'B', 'C', 'D']

type Props = { topicId: string; title: string; titleTa: string; questions: Question[]; accent: string }
type Progress = { n: number; picked: number | null; revealed: boolean; score: number }

const START: Progress = { n: 0, picked: null, revealed: false, score: 0 }

/**
 * Progress survives leaving the slide (Back, the Topics button, a level switch) for the rest of
 * the session, so a stray key never throws away a class's answers. Keyed by quiz and level.
 */
const saved = new Map<string, Progress>()

/** One low-poly star for each question: lit for each point scored. */
function ScoreStars({ score, total }: { score: number; total: number }) {
  const { t } = useLang()
  const items = Array.from({ length: total }, (_, i): Item => ({ k: 'ball', x: 50 + i * 100, y: 50, r: 34, color: i < score ? '#ffb347' : '#2c3463', glow: i < score, detail: 1 }))
  return (
    <Stage3D viewBox={[0, 0, total * 100, 100]} className="w-full" label={t(`${score} of ${total} stars lit`, `${total} விண்மீன்களில் ${score} ஒளிர்கின்றன`)} items={items}>
      {(flat) => flat && items.map((_, i) => <circle key={i} cx={50 + i * 100} cy={50} r={34} fill={i < score ? '#ffb347' : '#2c3463'} />)}
    </Stage3D>
  )
}

function AnswerMark({ state, letter }: { state: 'idle' | 'right' | 'wrong' | 'dim'; letter: string }) {
  return (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl font-bold ${state === 'right' ? 'bg-aurora text-space-950' : state === 'wrong' ? 'bg-red-400 text-space-950' : 'bg-space-700 text-star'}`}>
      {state === 'right' || state === 'wrong' ? (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={state === 'right' ? 'M5 12.5l4.5 4.5L19 7.5' : 'M7 7l10 10M17 7L7 17'} />
        </svg>
      ) : letter}
    </span>
  )
}

/**
 * A classroom quiz: one question at a time, big answer buttons, instant feedback.
 * Keys 1–4 pick an answer, Backspace undoes the pick, R reveals the answer.
 * The clicker's "next" reveals the answer, then moves to the next question, and only
 * leaves the slide once the score is showing.
 */
function QuizRun({ topicId, title: titleEn, titleTa, questions, accent, storeKey }: Props & { storeKey: string }) {
  const { t } = useLang()
  const wide = useWide()
  const title = t(titleEn, titleTa)
  const quizWord = t('Quiz', 'வினாடி வினா')
  const [{ n, picked, revealed, score }, setProgress] = useState<Progress>(() => saved.get(storeKey) ?? START)
  const done = n >= questions.length
  const q = questions[Math.min(n, questions.length - 1)]
  const answered = picked !== null || revealed

  useEffect(() => {
    saved.set(storeKey, { n, picked, revealed, score })
  }, [storeKey, n, picked, revealed, score])

  const pick = (i: number) => {
    if (answered) return
    setProgress((p) => ({ ...p, picked: i, score: p.score + (i === q.answer ? 1 : 0) }))
  }
  const undo = () => {
    if (picked === null || revealed) return
    setProgress((p) => ({ ...p, picked: null, score: p.score - (p.picked === q.answer ? 1 : 0) }))
  }
  const reveal = () => setProgress((p) => ({ ...p, revealed: true }))
  const next = () => setProgress((p) => ({ ...p, n: p.n + 1, picked: null, revealed: false }))
  const restart = () => setProgress(START)

  useSlideNext(() => {
    if (done) return false
    if (answered) next()
    else reveal()
    return true
  })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target instanceof HTMLInputElement) return
      if (done) return
      const idx = '1234'.indexOf(e.key)
      if (idx >= 0 && idx < q.options.length && !answered) {
        e.preventDefault()
        pick(idx)
      } else if (e.key === 'Backspace') {
        e.preventDefault()
        undo()
      } else if ((e.key === 'r' || e.key === 'R') && !answered) {
        reveal()
      } else if (e.key === 'Enter' && answered && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (done) {
    const pct = score / questions.length
    const message =
      pct === 1
        ? t('Perfect score! Astronomers in the making.', 'முழு மதிப்பெண்! வருங்கால வானியலாளர்கள்!')
        : pct >= 0.7
          ? t('Great work!', 'அருமை!')
          : pct >= 0.4
            ? t('Good effort: let’s review the tricky ones.', 'நல்ல முயற்சி: கடினமான கேள்விகளை மீண்டும் பார்ப்போம்.')
            : t('Time for a quick recap of this topic.', 'இந்தத் தலைப்பைச் சுருக்கமாக மீண்டும் பார்ப்போம்.')
    if (wide)
      return (
        <div data-frame className="flex h-full flex-col">
          <h1 className="h-[5.8rem] font-display text-[2.375rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance">{message}</h1>
          <div className="mt-3 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_35%] gap-4">
            <div className="stage flex min-h-0 flex-col items-center justify-center gap-6 rounded-2xl border border-space-700 bg-[#03040b] p-6">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SPRING_SOFT} className="font-display text-9xl leading-none font-extrabold tracking-[-0.04em] tabular-nums">
                {score} / {questions.length}
              </motion.div>
              <div className="w-full max-w-[34rem]"><ScoreStars score={score} total={questions.length} /></div>
            </div>
            <div className="flex min-h-0 flex-col rounded-2xl border border-space-700 bg-space-900/75 p-5">
              <p className="text-lg font-semibold" style={{ color: `color-mix(in srgb, ${accent} var(--ink), #05060f)` }}>{title} · {quizWord}</p>
              <p className="mt-3 text-lg leading-snug text-dim">{t('Go back over any answers the class was unsure of, or press Next to go on.', 'வகுப்புக்கு ஐயமிருந்த விடைகளை மீண்டும் பாருங்கள், அல்லது தொடர “அடுத்து” அழுத்துங்கள்.')}</p>
              {hasActivity(topicId) && <Link to={`/try/${topicId}`} className="mt-auto mb-3 flex items-center justify-center gap-2 rounded-full bg-sun px-6 py-3 text-lg font-semibold text-space-950 hover:brightness-110">{t('Try it at home', 'வீட்டில் செய்து பாருங்கள்')}<ChevronRight className="h-5 w-5" /></Link>}
              <button type="button" onClick={restart} className={`${hasActivity(topicId) ? '' : 'mt-auto '}rounded-full border border-space-600 px-6 py-3 text-lg font-semibold text-star hover:border-star`}>{t('Try again', 'மீண்டும் முயல்க')}</button>
            </div>
          </div>
        </div>
      )
    return (
      <div className="mx-auto max-w-3xl text-center">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SPRING_SOFT} className="font-display text-8xl leading-none font-extrabold tracking-[-0.04em] tabular-nums sm:text-9xl">
          {score} / {questions.length}
        </motion.div>
        <p className="mt-5 text-2xl font-semibold text-star">{message}</p>
        <p className="mt-1 text-lg text-dim">{title} · {quizWord}</p>
        <button type="button" onClick={restart} className="mt-8 rounded-full border border-space-600 bg-space-900/70 px-6 py-2.5 text-lg hover:border-nebula">
          {t('Try again', 'மீண்டும் முயல்க')}
        </button>
        {hasActivity(topicId) && <Link to={`/try/${topicId}`} className="mx-auto mt-4 flex min-h-[44px] w-fit items-center gap-1.5 text-lg font-semibold text-sun underline-offset-4 hover:underline">{t('Try it at home', 'வீட்டில் செய்து பாருங்கள்')}<ChevronRight className="h-5 w-5" /></Link>}
      </div>
    )
  }

  const answerState = (i: number) => (!answered ? 'idle' : i === q.answer ? 'right' : i === picked ? 'wrong' : 'dim')
  const verdict = picked === null ? t('Answer', 'விடை') : picked === q.answer ? t('Correct!', 'சரி!') : t('Not quite.', 'சரியில்லை.')

  // Same frame as every other slide: the question is the title, the answers take the place of the picture
  // and the panel holds the score, the explanation and the next step, so nothing moves on answering.
  if (wide) {
    // One size for all four answers, set by the longest answer and the longest single word (Tamil words can fill a line)
    const longest = Math.max(...q.options.map((o) => o.length))
    const longestWord = Math.max(...q.options.flatMap((o) => o.split(/\s+/)).map((w) => w.length))
    return (
      <div data-frame className="flex h-full flex-col">
        <h1 className={`h-[5.8rem] font-display leading-[1.1] font-extrabold tracking-[-0.025em] text-balance ${q.q.length > 90 ? 'text-[1.7rem]' : q.q.length > 38 ? 'text-[2.375rem]' : 'text-[3.25rem]'}`}>{q.q}</h1>
        <div className="mt-3 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_35%] gap-4">
          <motion.div key={n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="grid min-h-0 grid-cols-2 grid-rows-2 gap-4" role="group" aria-label={t('Answers', 'விடைகள்')}>
            {q.options.map((opt, i) => {
              const state = answerState(i)
              const styles = {
                idle: 'border-space-700 bg-space-900/75 hover:border-star hover:bg-space-800',
                right: 'border-aurora bg-aurora/18',
                wrong: 'border-red-400 bg-red-400/18',
                dim: 'border-space-700 bg-space-900/50 opacity-45',
              }[state]
              return (
                <button key={i} type="button" disabled={answered} onClick={() => pick(i)} className={`flex min-h-0 flex-col items-start justify-between gap-3 rounded-2xl border p-5 text-left transition-[background-color,border-color,opacity,scale] duration-150 ease-snappy enabled:active:scale-[0.99] ${styles}`}>
                  <AnswerMark state={state} letter={LETTERS[i]} />
                  <span className={`max-w-full leading-tight font-semibold text-balance wrap-anywhere text-star ${longest > 60 || longestWord > 22 ? 'text-[1.0625rem]' : longest > 38 ? 'text-xl' : 'text-[1.625rem]'}`}>{opt}</span>
                </button>
              )
            })}
          </motion.div>

          <div className="flex min-h-0 flex-col rounded-2xl border border-space-700 bg-space-900/75 p-5">
            <div className="flex items-baseline justify-between gap-3 text-base text-dim tabular-nums">
              <span>{t('Question', 'கேள்வி')} <span className="font-semibold text-star">{n + 1}</span> / {questions.length}{q.advanced && <span className="ml-2 text-nebula">{t('Advanced', 'மேம்பட்ட')}</span>}</span>
              <span>{t('Score', 'மதிப்பெண்')} <span className="text-xl font-semibold text-star">{score}</span></span>
            </div>
            <div className="mt-2.5 flex gap-1.5" aria-hidden="true">
              {questions.map((_, i) => <span key={i} className="h-1.5 flex-1 rounded-full transition-colors duration-200" style={{ background: i < n + (answered ? 1 : 0) ? accent : 'var(--color-space-600)' }} />)}
            </div>
            <div className="my-4 min-h-0 flex-1" aria-live="polite">
              <FitToScreen minWidth={0} centre={false}>
                {answered ? (
                  <div className="space-y-3">
                    <Callout color={picked === null ? 'var(--color-star)' : picked === q.answer ? 'var(--color-aurora)' : '#f87171'}>{verdict}</Callout>
                    <p className="text-xl leading-normal text-star">{q.explain}</p>
                  </div>
                ) : (
                  <p className="text-lg leading-normal text-dim">{t('Let the class vote, then click an answer or press 1–4.', 'வகுப்பை வாக்களிக்கச் செய்து, பிறகு ஒரு விடையைக் கிளிக் செய்யுங்கள் அல்லது 1–4 அழுத்துங்கள்.')}</p>
                )}
              </FitToScreen>
            </div>
            {answered ? (
              <button type="button" onClick={next} className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-sun px-6 py-3 text-lg font-semibold text-space-950 hover:brightness-110">
                {n + 1 < questions.length ? t('Next question', 'அடுத்த கேள்வி') : t('See score', 'மதிப்பெண்ணைப் பார்')}
                <ChevronRight className="h-5 w-5" />
              </button>
            ) : (
              <button type="button" onClick={reveal} className="shrink-0 rounded-full border border-space-600 px-6 py-3 text-lg font-semibold text-star hover:border-star">{t('Reveal answer', 'விடையைக் காட்டு')} (R)</button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-3 flex flex-col gap-1 text-sm font-semibold sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:text-base">
        <span style={{ color: `color-mix(in srgb, ${accent} var(--ink), #05060f)` }}>{title} · {quizWord}</span>
        <span className="text-dim tabular-nums">
          {t('Question', 'கேள்வி')} {n + 1} / {questions.length} · {t('Score', 'மதிப்பெண்')} {score}
        </span>
      </div>
      <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-space-800">
        <div
          className="h-full w-full origin-left transition-transform duration-200 ease-snappy"
          style={{ transform: `scaleX(${(n + (answered ? 1 : 0)) / questions.length})`, background: accent }}
        />
      </div>

        {/* Enter moves on at once: the next question appears without waiting for the old one to leave. */}
      <motion.div key={n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
          <h1 className="font-display text-3xl leading-[1.08] font-extrabold tracking-[-0.025em] text-balance sm:text-[2.75rem]">
            {q.q}
            {q.advanced && <span className="ml-3 rounded-full bg-nebula/20 px-2.5 py-0.5 align-middle text-xs font-semibold tracking-widest text-nebula uppercase">{t('Advanced', 'மேம்பட்ட')}</span>}
          </h1>

          <div className="mt-6 grid gap-3 sm:grid-cols-2" role="group" aria-label={t('Answers', 'விடைகள்')}>
            {q.options.map((opt, i) => {
              const state = answerState(i)
              const styles = {
                idle: 'border-space-600 bg-space-900/75 hover:border-nebula hover:bg-space-800',
                right: 'border-aurora bg-aurora/15',
                wrong: 'border-red-400 bg-red-400/15',
                dim: 'border-space-700 bg-space-900/50 opacity-50',
              }[state]
              return (
                <button
                  key={i}
                  type="button"
                  disabled={answered}
                  onClick={() => pick(i)}
                  className={`flex items-center gap-4 rounded-2xl border-2 px-4 py-4 text-left text-lg transition-[color,background-color,border-color,opacity,scale] duration-150 ease-snappy enabled:active:scale-[0.98] sm:text-xl ${styles}`}
                >
                  <AnswerMark state={state} letter={LETTERS[i]} />
                  <span>{opt}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 min-h-24">
            {answered ? (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="flex flex-col gap-4 rounded-2xl border border-space-700 bg-space-900/75 p-5 sm:flex-row sm:items-center">
                <p className="flex-1 text-lg text-dim">
                  <span className={`mr-2 font-semibold ${picked === null ? 'text-star' : picked === q.answer ? 'text-aurora' : 'text-red-400'}`}>
                    {verdict}
                  </span>
                  {q.explain}
                </p>
                <button type="button" onClick={next} className="shrink-0 rounded-full bg-sun px-6 py-2.5 font-semibold text-space-950 hover:brightness-110">
                  {n + 1 < questions.length ? t('Next question →', 'அடுத்த கேள்வி →') : t('See score', 'மதிப்பெண்ணைப் பார்')}
                </button>
              </motion.div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-dim">
                <span>{t('Let the class vote, then click an answer (or press 1–4). The clicker’s next button reveals it.', 'வகுப்பை வாக்களிக்கச் செய்து, பிறகு ஒரு விடையைக் கிளிக் செய்யுங்கள் (அல்லது 1–4 அழுத்துங்கள்). கிளிக்கரின் அடுத்த பொத்தான் விடையைக் காட்டும்.')}</span>
                <button type="button" onClick={reveal} className="rounded-full border border-space-600 px-4 py-1.5 hover:text-star">
                  {t('Reveal answer', 'விடையைக் காட்டு')} (R)
                </button>
              </div>
            )}
          </div>
        </motion.div>
    </div>
  )
}

type TaQuestions = (typeof quizzesTa)[keyof typeof quizzesTa]

function hash(text: string) {
  let h = 7
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) | 0
  return Math.abs(h)
}

/**
 * Spreads the correct answers across A–D. The data was written with most answers in B, which
 * a class quickly spots. Each correct option swaps places with the option in its target slot,
 * the same way in every language. Ordered number lists (1 day, 1 week, …) keep their order.
 */
function spreadAnswers(questions: Question[], seed: number) {
  return questions.map((q, i) => {
    if (q.options.every((o) => /\d/.test(o))) return q
    const target = (i + seed) % q.options.length
    if (target === q.answer) return q
    const options = [...q.options]
    ;[options[target], options[q.answer]] = [options[q.answer], options[target]]
    return { ...q, options, answer: target }
  })
}

/**
 * Picks the questions for the current level and language. Each level keeps its own progress;
 * changing language keeps your place and score. The correct answer always comes from the English data.
 */
export function Quiz({ topicId, title, titleTa, questions, questionsTa, accent }: Props & { questionsTa?: TaQuestions }) {
  const { level } = useLevel()
  const { lang } = useLang()
  const localised = lang === 'ta' && questionsTa ? questions.map((q, i) => (questionsTa[i] ? { ...q, ...questionsTa[i] } : q)) : questions
  const spread = spreadAnswers(localised, hash(title))
  const list = level === 'advanced' ? spread : spread.filter((q) => !q.advanced)
  const storeKey = `${title}|${level}`
  return <QuizRun key={storeKey} storeKey={storeKey} topicId={topicId} title={title} titleTa={titleTa} questions={list} accent={accent} />
}
