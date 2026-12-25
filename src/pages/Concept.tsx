import { useEffect, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CLUB_NAME, DevelopedBy } from '../components/Brand'
import { ChevronLeft, ChevronRight } from '../components/Icons'
import { LanguageToggle } from '../components/LanguageToggle'
import { concepts, topicText } from '../data/topics'
import { useLang } from '../hooks/useLang'
import { InscriptionArt, StonesArt, TelescopeArt } from '../topics/concept/PageArt'
import { PARTS } from '../topics/concept/parts'

/** The picture for each concept. */
const PICTURES: Record<string, ReactNode> = { telescope: <TelescopeArt />, 'takkolam-eclipse': <InscriptionArt />, 'solstice-sunrise': <StonesArt /> }

/**
 * One concept at a time: each panel opens a short set of slides about only that. On a wide screen the panel under
 * the pointer (or the keyboard focus) widens and lists its parts; on a phone every panel is open.
 */
export default function Concept() {
  const { lang, t } = useLang()
  const navigate = useNavigate()
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'h' || e.key === 'H') navigate('/')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <header className="flex shrink-0 items-center justify-between gap-4 px-3 py-2.5 sm:px-6">
        <Link to="/" className="flex items-center gap-3 rounded-full pr-3 text-sm text-dim transition-colors duration-150 ease-snappy hover:text-star" aria-label={`${CLUB_NAME}: ${t('all topics', 'அனைத்துத் தலைப்புகள்')}`}>
          <img src={`${import.meta.env.BASE_URL}tasc-logo.png`} alt="" width={48} height={42} className="h-8 w-auto" />
          <ChevronLeft className="h-4 w-4" />
          {t('Topics', 'தலைப்புகள்')}
        </Link>
        <LanguageToggle />
      </header>

      <main className="flex flex-1 flex-col px-4 pb-4 sm:px-6 lg:min-h-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1">
          <h1 className={`font-display font-bold tracking-[-0.025em] text-star ${lang === 'ta' ? 'text-3xl leading-[1.25] lg:text-[2.25rem]' : 'text-4xl leading-[1.1] lg:text-[2.75rem]'}`}>{t('One concept at a time', 'ஒரு நேரத்தில் ஒரு கருத்து')}</h1>
          <p className="text-lg leading-snug text-pretty text-dim">{t('Choose one. Its slides are only about that.', 'ஒன்றைத் தேர்ந்தெடுங்கள்; முழுவதும் அதைப் பற்றியே.')}</p>
        </div>
        <ul className="mt-5 flex flex-col gap-4 lg:min-h-0 lg:flex-1 lg:flex-row lg:gap-3">
          {concepts.map((c, i) => {
            const text = topicText(c, lang)
            const on = i === active
            return (
              <li
                key={c.id}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`stage relative isolate flex min-w-0 flex-col justify-end overflow-hidden rounded-2xl bg-[#070a16] pt-60 lg:basis-0 lg:pt-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${on ? 'lg:grow-[2.1]' : 'lg:grow'}`}
              >
                <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMin slice" className={`absolute inset-x-0 top-0 -z-10 h-96 w-full transition-opacity duration-500 lg:h-full ${on ? '' : 'lg:opacity-85'}`} aria-hidden="true">{PICTURES[c.id]}</svg>
                {/* Darkens the foot of the picture so the words read clearly */}
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#070a16_10%,rgb(7_10_22/0.9)_30%,rgb(7_10_22/0)_54%)]" />
                <Link to={`/topic/${c.id}/1`} className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sun" aria-label={text.title} />
                <div className="pointer-events-none relative p-5 lg:p-4 xl:p-6">
                  <h2 className={`font-display leading-[1.2] font-bold tracking-[-0.02em] text-star ${lang === 'ta' ? 'text-2xl lg:text-[1.2rem] xl:text-[1.5rem]' : 'text-[1.75rem] lg:text-[2.125rem]'}`}>{text.title}</h2>
                  <p className="mt-1.5 max-w-[30rem] text-base leading-snug text-pretty text-star/80 lg:min-h-[2lh] lg:text-lg lg:leading-snug">{text.tagline}</p>
                  {/* Each part opens its own slide */}
                  <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${on ? 'grid-rows-[1fr]' : 'lg:invisible lg:grid-rows-[0fr] lg:opacity-0'}`}>
                    <ol className="flex min-h-0 flex-wrap gap-x-2 overflow-hidden lg:w-[34rem] lg:max-w-[calc(50vw-5rem)]">
                      {PARTS[c.id].map((p, j) => (
                        <li key={p[0]} className="pt-2.5">
                          <Link to={`/topic/${c.id}/${j + 1}`} className="pointer-events-auto flex min-h-[40px] items-center rounded-md border border-white/25 bg-white/10 px-3.5 text-base font-semibold whitespace-nowrap text-star transition-colors duration-150 hover:border-sun hover:bg-sun hover:text-[#05060f] pointer-coarse:min-h-[44px]">{t(...p)}</Link>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
                <span className={`absolute top-5 right-5 hidden h-11 w-11 place-items-center rounded-full bg-star text-[#05060f] transition-opacity duration-300 lg:grid ${on ? '' : 'opacity-0'}`} aria-hidden="true"><ChevronRight className="h-5 w-5" /></span>
              </li>
            )
          })}
        </ul>
        <footer className="mt-4 flex shrink-0 justify-end"><DevelopedBy /></footer>
      </main>
    </div>
  )
}
