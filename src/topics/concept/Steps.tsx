import { Link } from 'react-router-dom'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'

const STEPS: Bi[] = [
  ['What the stone says', 'கல் சொல்வது'],
  ['What the sky shows', 'வானம் காட்டுவது'],
  ['How do we know?', 'எப்படித் தெரியும்?'],
]

/** Every Stone and Sky story has the same three steps, one slide each. */
export function Steps({ story, now }: { story: string; now: 1 | 2 | 3 }) {
  const { t } = useLang()
  return (
    <ol className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] font-semibold lg:gap-x-5 lg:text-base">
      {STEPS.map((s, i) => (
        <li key={s[0]}>
          <Link to={`/topic/${story}/${i + 1}`} aria-current={i + 1 === now ? 'step' : undefined} className={`block border-b-2 py-1 pointer-coarse:py-3 ${i + 1 === now ? 'border-sun text-sun' : 'border-transparent text-dim hover:text-star'}`}>{t(...s)}</Link>
        </li>
      ))}
    </ol>
  )
}
