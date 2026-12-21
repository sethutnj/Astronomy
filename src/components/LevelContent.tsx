import { AnimatePresence, motion } from 'framer-motion'
import { useContext, type ReactNode } from 'react'
import { useLang } from '../hooks/useLang'
import { useLevel } from '../hooks/useLevel'
import { EASE_OUT } from '../lib/motion'
import { Frame } from './frame'
import { More } from './More'

/** Shown only in Basic mode. */
export function BasicOnly({ children }: { children: ReactNode }) {
  const { level } = useLevel()
  return level === 'basic' ? <>{children}</> : null
}

/** An extra "go deeper" panel that appears only in Advanced mode. */
export function Advanced({ children, title }: { children: ReactNode; title?: string }) {
  const { level } = useLevel()
  const { t } = useLang()
  const framed = useContext(Frame)
  if (framed)
    return level === 'advanced' ? <More label={t('Go deeper', 'ஆழமாக அறிய')} title={title ?? ''}>{children}</More> : null
  return (
    <AnimatePresence initial={false}>
      {level === 'advanced' && (
        <motion.div
          // Switched with the L key, often mid-lecture: a short fade only. Animating height would
          // make the whole slide rescale frame by frame while it fits itself to the screen.
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0 } }}
          transition={{ duration: 0.15, ease: EASE_OUT }}
        >
          <div className="advanced-note rounded-2xl border border-nebula/40 bg-nebula/10 p-4">
            <div className="mb-2 text-xs font-bold tracking-widest text-nebula uppercase">
              {t('Advanced', 'மேம்பட்ட')} · {title ?? t('Go deeper', 'ஆழமாக அறிய')}
            </div>
            <div className="text-dim">{children}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
