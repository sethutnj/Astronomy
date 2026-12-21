import { AnimatePresence, motion } from 'framer-motion'
import { EASE_OUT } from '../lib/motion'
import { useEffect } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { useLang } from '../hooks/useLang'

/** Registers the service worker and briefly confirms when the site is ready to use offline. */
export function PwaStatus() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
  } = useRegisterSW()
  const { t } = useLang()

  useEffect(() => {
    if (!offlineReady) return
    const t = setTimeout(() => setOfflineReady(false), 5000)
    return () => clearTimeout(t)
  }, [offlineReady, setOfflineReady])

  return (
    <AnimatePresence>
      {offlineReady && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12, transition: { duration: 0.2, ease: EASE_OUT } }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed right-4 bottom-4 z-50 rounded-xl border border-aurora/50 bg-space-900/95 px-4 py-3 text-sm shadow-2xl backdrop-blur"
        >
          <span className="text-aurora">✓</span>{' '}
          {t('Saved for offline use: this presentation now works without internet.', 'ஆஃப்லைன் பயன்பாட்டுக்குச் சேமிக்கப்பட்டது: இனி இணையம் இல்லாமலும் இந்த விளக்கக்காட்சி இயங்கும்.')}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
