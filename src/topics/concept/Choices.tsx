import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'

/** A row of buttons, one of them chosen. */
export function Choices({ label, options, value, onPick }: { label: Bi; options: readonly Bi[]; value: number; onPick: (index: number) => void }) {
  const { t } = useLang()
  return (
    <div className="mt-5 flex max-w-[36rem] flex-wrap gap-2" role="group" aria-label={t(...label)}>
      {options.map((o, i) => (
        <button key={o[0]} type="button" aria-pressed={i === value} onClick={() => onPick(i)} className={`rounded-md border px-4 py-2 text-base font-semibold ${i === value ? 'border-sun bg-sun text-[#05060f]' : 'border-space-600 bg-space-950/50 text-star hover:border-star'}`}>{t(...o)}</button>
      ))}
    </div>
  )
}
