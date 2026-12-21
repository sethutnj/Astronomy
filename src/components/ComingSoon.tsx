import type { Topic } from '../data/topics'
import { pad, topicText } from '../data/topics'
import { useLang } from '../hooks/useLang'

export function ComingSoon({ topic }: { topic: Topic }) {
  const { lang, t } = useLang()
  const text = topicText(topic, lang)
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="mb-3 text-sm font-bold tracking-[0.2em] uppercase" style={{ color: topic.accent }}>
        {t('Topic', 'தலைப்பு')} {pad(topic.number)}
      </div>
      <h1 className="font-display text-4xl font-bold sm:text-5xl">{text.title}</h1>
      <p className="mt-4 text-xl text-dim">{text.tagline}</p>

      <div className="mt-10 rounded-2xl border border-space-600 bg-space-900/70 p-6 backdrop-blur">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-semibold">{t('Interactive demos planned', 'திட்டமிடப்பட்ட செயல்விளக்கங்கள்')}</h2>
          <span className="rounded-full border border-space-600 px-3 py-0.5 text-xs text-dim">
            {t('Arrives in Phase', 'வரும் கட்டம்:')} {topic.phase}
          </span>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {topic.demos.map((d) => (
            <li key={d} className="flex items-start gap-3 text-dim">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ background: topic.accent }} />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
