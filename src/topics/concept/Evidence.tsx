import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'

/** The two sides of the third step: what the evidence shows, and what is still open. */
export function Evidence({ known, open }: { known: readonly Bi[]; open: readonly Bi[] }) {
  const { t } = useLang()
  const list = (title: string, items: readonly Bi[], color: string) => (
    <section className="mt-5 max-w-[36rem] lg:mt-3.5">
      <h2 className="font-display text-xl font-bold lg:text-[1.25rem]" style={{ color }}>{title}</h2>
      <ul className="mt-1 space-y-1">
        {items.map((b) => <li key={b[0]} className="text-lg leading-relaxed text-pretty lg:text-[1.1rem] lg:leading-[1.5]">{t(...b)}</li>)}
      </ul>
    </section>
  )
  return (
    <>
      {list(t('What we know', 'தெரிந்தது'), known, 'var(--color-aurora)')}
      {list(t('What we do not know yet', 'இன்னும் தெரியாதது'), open, 'var(--color-sun)')}
    </>
  )
}
