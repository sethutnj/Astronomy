import { AnimatePresence, motion } from 'framer-motion'
import { useLang } from '../hooks/useLang'
import { EASE_OUT } from '../lib/motion'

const rows: [string, string, string][] = [
  ['→ / Space / Page Down', 'Next slide', 'அடுத்த ஸ்லைடு'],
  ['← / Page Up', 'Previous slide', 'முந்தைய ஸ்லைடு'],
  ['F', 'Toggle fullscreen', 'முழுத்திரை ஆன் / ஆஃப்'],
  ['L', 'Switch Basic / Advanced', 'அடிப்படை / மேம்பட்ட நிலை மாற்று'],
  ['C', 'Bright-room / dark-room colours', 'வெளிச்ச அறை / இருண்ட அறை நிறங்கள்'],
  ['N', 'Notes in a second window', 'குறிப்புகள், இரண்டாவது சாளரத்தில்'],
  ['?', 'Show / hide this help', 'இந்த உதவியைக் காட்டு / மறை'],
  ['T', 'Go to the thank-you slide', 'நன்றி ஸ்லைடுக்குச் செல்'],
  ['H', 'Back to all topics', 'அனைத்துத் தலைப்புகளுக்கும் திரும்பு'],
  ['1–4', 'Quiz: pick an answer', 'வினாடி வினா: விடையைத் தேர்ந்தெடு'],
  ['Backspace', 'Quiz: undo the pick', 'வினாடி வினா: தேர்வை நீக்கு'],
  ['R', 'Quiz: reveal the answer', 'வினாடி வினா: விடையைக் காட்டு'],
  ['→ / Enter', 'Quiz: reveal, then next question', 'வினாடி வினா: விடையைக் காட்டு, பிறகு அடுத்த கேள்வி'],
]

export function ShortcutsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang()
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-space-950/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.12, ease: EASE_OUT } }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="shortcuts-title"
            className="w-full max-w-md rounded-2xl border border-space-600 bg-space-900 p-6 shadow-2xl"
            initial={{ scale: 0.95, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, y: 4, transition: { duration: 0.12, ease: EASE_OUT } }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="shortcuts-title" className="mb-4 text-xl font-bold">{t('Keyboard shortcuts', 'விசைப்பலகை குறுக்குவழிகள்')}</h2>
            <dl className="space-y-2">
              {rows.map(([k, v, ta]) => (
                <div key={v} className="flex justify-between gap-4">
                  <dt className="font-mono text-sm text-sun">{k}</dt>
                  <dd className="text-sm text-dim">{t(v, ta)}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              autoFocus
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-space-700 py-2 font-medium transition-[background-color,scale] duration-150 ease-snappy hover:bg-space-600 active:scale-[0.98]"
            >
              {t('Close', 'மூடு')}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
