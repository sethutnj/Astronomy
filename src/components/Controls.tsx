import { useId, type ReactNode } from 'react'
import { useLang } from '../hooks/useLang'

type SliderProps = {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  /** Formatted value shown to the right of the label. */
  display?: ReactNode
  accent?: string
}

export function Slider({ label, value, min, max, step = 1, onChange, display, accent = 'var(--color-nebula)' }: SliderProps) {
  const id = useId()
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-dim">{label}</label>
        <span className="font-mono text-sm text-star tabular-nums">{display ?? value}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer pointer-coarse:h-[44px]"
        style={{ accentColor: accent }}
      />
    </div>
  )
}

type Option<T extends string> = { value: T; label: string }

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
}) {
  return (
    <div>
      <div className="mb-1.5 text-sm font-medium text-dim">{label}</div>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1 rounded-xl border border-space-600 bg-space-950/60 p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={`flex-1 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,scale] duration-150 ease-snappy ${
              value === o.value ? 'bg-space-600 text-star' : 'text-dim hover:text-star'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function PlayButton({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  const { t } = useLang()
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      className="flex items-center gap-2 rounded-full bg-sun px-4 py-1.5 text-sm font-semibold text-space-950 transition-[filter,scale] duration-150 ease-snappy hover:brightness-110"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M7 4.5v15l13-7.5z" />}
      </svg>
      {playing ? t('Pause', 'நிறுத்து') : t('Play', 'இயக்கு')}
    </button>
  )
}
