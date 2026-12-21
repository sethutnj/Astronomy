import { motion } from 'framer-motion'
import { useId } from 'react'
import { EASE_OUT } from '../lib/motion'

type Option<T extends string> = { value: T; label: string; title?: string; lang?: string }
type Props<T extends string> = { label: string; options: Option<T>[]; value: T; onChange: (value: T) => void }

/** A small switch with a light thumb that slides to the chosen side. */
export function Segmented<T extends string>({ label, options, value, onChange }: Props<T>) {
  const id = useId()
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-full bg-space-800/90 p-[3px]">
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            lang={o.lang}
            title={o.title}
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`relative rounded-full px-2.5 py-1 text-xs leading-4 font-semibold whitespace-nowrap transition-colors duration-150 ease-snappy pointer-coarse:min-h-[38px] pointer-coarse:px-3 ${on ? 'text-space-950' : 'text-dim hover:text-star'}`}
          >
            {on && <motion.span layoutId={id} layoutDependency={value} className="absolute inset-0 rounded-full bg-star" transition={{ duration: 0.2, ease: EASE_OUT }} />}
            <span className="relative">{o.label}</span>
          </button>
        )
      })}
    </div>
  )
}
