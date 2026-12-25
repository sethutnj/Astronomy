import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { EASE_OUT } from '../lib/motion'

type Word = { text: string; /** Smaller lettering for a long word, as a share of the full size. */ size?: number }

const FIRST = 3200
const EACH = 1700

/**
 * One word of a title that keeps changing: the first word, then each of the others, then the first again.
 * The first word stays longest, and is the only one shown with "reduce motion" and read by screen readers.
 */
export function ChangingWord({ words, className = '' }: { words: readonly Word[]; className?: string }) {
  const still = useReducedMotion()
  const [at, setAt] = useState(0)
  useEffect(() => {
    if (still) return
    const timer = setTimeout(() => setAt((at + 1) % words.length), at === 0 ? FIRST : EACH)
    return () => clearTimeout(timer)
  }, [at, still, words.length])
  const word = words[still ? 0 : at]
  return (
    <span className={`grid items-baseline justify-items-start whitespace-nowrap *:[grid-area:1/1] ${className}`}>
      {/* Keeps the line's height, so nothing below it moves */}
      <span className="opacity-0">{words[0].text}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word.text}
          data-word
          aria-hidden="true"
          style={{ fontSize: `${word.size ?? 1}em` }}
          initial={{ opacity: 0, y: '0.3em' }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } }}
          exit={{ opacity: 0, y: '-0.2em', transition: { duration: 0.2, ease: EASE_OUT } }}
        >
          {word.text}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
