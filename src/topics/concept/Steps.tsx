import { Link } from 'react-router-dom'
import { useLang } from '../../hooks/useLang'
import { PARTS } from './parts'

/** The parts of a concept, one slide each. */
export function Steps({ story, now }: { story: string; now: number }) {
  const { t } = useLang()
  return (
    <ol className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] font-semibold lg:w-max lg:flex-nowrap lg:text-[0.9375rem]">
      {PARTS[story].map((s, i) => (
        <li key={s[0]}>
          <Link to={`/topic/${story}/${i + 1}`} aria-current={i + 1 === now ? 'step' : undefined} className={`block border-b-2 py-1 pointer-coarse:py-3 ${i + 1 === now ? 'border-sun text-sun' : 'border-transparent text-dim hover:text-star'}`}>{t(...s)}</Link>
        </li>
      ))}
    </ol>
  )
}
