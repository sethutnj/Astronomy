import type { ReactNode } from 'react'
import { useLang } from '../../hooks/useLang'

export function Title({ children }: { children: ReactNode }) {
  const { lang } = useLang()
  const size = lang === 'ta' ? 'text-[1.8rem] leading-[1.35] lg:text-[2.2rem]' : 'text-4xl leading-[1.08] tracking-[-0.025em] lg:text-[2.7rem]'
  return <h1 className={`font-display font-extrabold text-balance ${size}`}>{children}</h1>
}
