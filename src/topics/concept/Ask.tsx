import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'

type Props = {
  question: Bi
  options: readonly Bi[]
  /** Index of the right option. */
  answer: number
  /** The option chosen, or null while the class is still voting. */
  picked: number | null
  onPick: (index: number) => void
}

/** One question for a class vote. Picking any option, or the clicker, shows the answer. */
export function Ask({ question, options, answer, picked, onPick }: Props) {
  const { t } = useLang()
  const done = picked !== null
  return (
    <div className="mt-5 max-w-[34rem]">
      <p className="font-display text-xl leading-snug font-bold text-pretty text-sun lg:text-[1.5rem]">{t(...question)}</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={t(...question)}>
        {options.map((o, i) => {
          const right = done && i === answer
          const wrong = done && i === picked && i !== answer
          return (
            <button key={o[0]} type="button" disabled={done} onClick={() => onPick(i)} className={`rounded-full border px-5 py-2 text-lg font-semibold ${right ? 'border-aurora bg-aurora text-[#05060f]' : wrong ? 'border-[#ff8a8a] text-[#ffb3b3]' : done ? 'border-space-700 text-dim' : 'border-space-600 bg-space-950/50 text-star hover:border-star'}`}>
              {right && '✓ '}{wrong && '✗ '}{t(...o)}
            </button>
          )
        })}
      </div>
    </div>
  )
}
