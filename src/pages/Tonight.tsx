import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CLUB_NAME, DevelopedBy } from '../components/Brand'
import { PlayButton } from '../components/Controls'
import { ChevronLeft, ChevronRight } from '../components/Icons'
import { EventCard } from '../components/EventCard'
import { RoomToggle } from '../components/RoomToggle'
import { LanguageToggle } from '../components/LanguageToggle'
import { FitToScreen } from '../components/FitToScreen'
import { Segmented } from '../components/Segmented'
import { SkyPicture } from '../components/SkyPicture'
import { StageFit } from '../components/StageFit'
import { MoonNow } from '../components/TonightCard'
import { PLANET_NAMES } from '../data/planetNames'
import { useBrightRoom } from '../hooks/useBrightRoom'
import { useLang } from '../hooks/useLang'
import { useTonight } from '../hooks/useTonight'
import { useWide } from '../hooks/useWide'
import { bodySpot, clock, compass, moonAngle, moonLit, nightDate, phaseOf, type Showing } from '../lib/sky'
import { nearestFacing, type SkyTarget } from '../lib/skyView'

const MIN = 60_000
const FACINGS = [['0', 'N', 'வ'], ['90', 'E', 'கி'], ['180', 'S', 'தெ'], ['270', 'W', 'மே']] as const
/** One thing to look for. Choosing it turns the picture to the right time and direction. */
function Row({ picture, title, when, where, on, onPick }: { picture: ReactNode; title: string; when: string; where: string; on: boolean; onPick: () => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={onPick} className={`flex w-full items-center gap-3 rounded-xl border px-2.5 py-2 text-left transition-[background-color,border-color,scale] duration-150 ease-snappy ${on ? 'border-tasc/70 bg-space-800' : 'border-transparent hover:bg-space-800/70'}`}>
      <span className="grid h-11 w-11 shrink-0 place-items-center">{picture}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg leading-tight font-bold text-star">{title}</span>
        <span className="block text-[0.9375rem] leading-snug text-dim">{where}</span>
      </span>
      <span className="shrink-0 text-right text-[0.9375rem] leading-snug whitespace-pre-line text-star tabular-nums">{when}</span>
    </button>
  )
}

const PICTURES = import.meta.glob<string>('../assets/planets/*.webp', { eager: true, import: 'default' })
const height = (alt: number): readonly [string, string] => (alt > 55 ? ['high up', 'மிக உயரே'] : alt > 25 ? ['halfway up', 'நடு உயரத்தில்'] : ['low down', 'தாழ்வாக'])

/** A little after it clears the trees, when a planet is easier to find. The time and direction shown in the list. */
const bestTime = (p: Showing) => Math.min(p.from + 45 * MIN, (p.from + p.until) / 2)

export default function Tonight() {
  const { lang, t } = useLang()
  const wide = useWide()
  const room = useBrightRoom()
  const toggleRoom = room.toggle
  const navigate = useNavigate()
  const { now, night } = useTonight()
  const first = night.sunset + 20 * MIN
  const last = night.sunrise - 20 * MIN
  const live = now > first && now < last

  // Null means "follow the clock": now if it is dark, otherwise an hour and a half after sunset
  const [picked, setPicked] = useState<number | null>(null)
  const ms = Math.max(first, Math.min(last, picked ?? (live ? now : night.sunset + 90 * MIN)))
  const [target, setTarget] = useState<SkyTarget>(() => night.planets.find((p) => p.from <= ms && p.until >= ms)?.planet ?? 'moon')
  const [facing, setFacing] = useState(() => nearestFacing(bodySpot(target, ms).az))
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    let before = performance.now()
    let id = requestAnimationFrame(function step(time) {
      const gone = Math.min(time - before, 100)
      before = time
      // The whole night in about 40 seconds
      setPicked((p) => {
        const next = (p ?? ms) + (gone / 40_000) * (last - first)
        return next > last ? first : next
      })
      id = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `ms` is only the starting point
  }, [playing, first, last])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target instanceof HTMLInputElement) return
      if (e.key === 'PageDown' || e.key === 'ArrowRight') navigate('/topic/intro/1')
      else if (e.key === 'c' || e.key === 'C') toggleRoom()
      else if (e.key === 'PageUp' || e.key === 'ArrowLeft' || e.key === 'h' || e.key === 'H') navigate('/')
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, toggleRoom])

  const show = (what: SkyTarget, time: number) => {
    const m = Math.max(first, Math.min(last, time))
    setPlaying(false)
    setTarget(what)
    setPicked(m)
    setFacing(nearestFacing(bodySpot(what, m).az))
  }

  // The Moon: the best moment is early evening if it is up, else soon after it rises
  const moonUp = bodySpot('moon', night.dark).alt > 8
  const moonTime = moonUp ? night.dark : night.moonrise ? night.moonrise + 75 * MIN : null
  const evening = night.sunset + 90 * MIN
  const moonWhen = useMemo(() => {
    const parts: string[] = []
    if (night.moonrise) parts.push(`${t('Rises', 'உதயம்')} ${clock(night.moonrise, lang)}`)
    if (night.moonset) parts.push(`${t('Sets', 'மறைவு')} ${clock(night.moonset, lang)}`)
    return parts.join('\n') || t('Up all night', 'இரவு முழுவதும்')
  }, [night, lang, t])

  const picture = <SkyPicture ms={ms} facing={facing} target={target} />
  const controls = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 px-4 py-3">
      <PlayButton playing={playing} onToggle={() => setPlaying((p) => !p)} />
      <label className="flex min-w-48 flex-1 items-center gap-3">
        <span className="w-[6.6rem] shrink-0 font-display text-lg font-bold whitespace-nowrap text-star tabular-nums">{clock(ms, lang)}</span>
        <input type="range" min={0} max={Math.round((last - first) / MIN)} step={5} value={Math.round((ms - first) / MIN)} onChange={(e) => { setPlaying(false); setPicked(first + Number(e.target.value) * MIN) }} aria-label={t('Time of night', 'இரவு நேரம்')} aria-valuetext={clock(ms, lang)} className="h-2 w-full cursor-pointer pointer-coarse:h-[44px]" style={{ accentColor: 'var(--color-tasc)' }} />
      </label>
      <div className="flex items-center gap-2.5 text-sm text-dim">
        {t('Facing', 'நோக்கும் திசை')}
        <Segmented label={t('Direction you are facing', 'நீங்கள் நோக்கும் திசை')} value={String(facing) as (typeof FACINGS)[number][0]} onChange={(v) => setFacing(Number(v))} options={FACINGS.map(([value, en, ta]) => ({ value, label: t(en, ta), title: t(...compass(Number(value))) }))} />
      </div>
    </div>
  )

  const list = (
    <div className="space-y-1 p-2.5">
      <Row
        picture={<MoonNow at={moonTime ?? evening} className="w-11" />}
        title={t('Moon', 'நிலா')}
        where={`${t(...phaseOf(moonAngle(evening)))}, ${Math.round(moonLit(evening) * 100)}%`}
        when={moonWhen}
        on={target === 'moon'}
        onPick={() => show('moon', moonTime ?? evening)}
      />
      {night.planets.map((p) => {
        const best = bestTime(p)
        const spot = bodySpot(p.planet, best)
        return (<Row
          key={p.planet}
          picture={<img src={PICTURES[`../assets/planets/${p.planet}.webp`]} alt="" width={200} height={200} className="w-11" />}
          title={t(...PLANET_NAMES[p.planet])}
          where={`${t(...compass(spot.az))}, ${t(...height(spot.alt))}`}
          when={p.dusk && p.dawn ? t('All night', 'இரவு முழுவதும்') : `${clock(p.from, lang)}\n${p.dawn ? t('until dawn', 'விடியல் வரை') : t(`to ${clock(p.until, 'en')}`, `${clock(p.until, 'ta')} வரை`)}`}
          on={target === p.planet}
          onPick={() => show(p.planet, best)}
        />)
      })}
      {night.hidden.length > 0 && <p className="px-2.5 pt-1.5 text-[0.9375rem] leading-snug text-dim">{t('Not visible tonight', 'இன்றிரவு தெரியாதவை')}: {night.hidden.map((p) => t(...PLANET_NAMES[p])).join(', ')}</p>}
      <dl className="mx-2.5 mt-2! grid grid-cols-3 gap-2 border-t border-space-700 pt-3">
        {([[t('Sunset', 'சூரிய மறைவு'), night.sunset], [t('Fully dark', 'முழு இருள்'), night.dark], [t('Sunrise', 'சூரிய உதயம்'), night.sunrise]] as const).map(([label, time]) => (
          <div key={label}>
            <dt className="text-sm text-dim">{label}</dt>
            <dd className={`leading-tight font-semibold whitespace-nowrap text-star tabular-nums ${lang === 'ta' ? 'text-[0.9375rem]' : 'text-lg'}`}>{clock(time, lang)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )

  const top = (
    <header className="flex shrink-0 items-center justify-between gap-4 px-3 py-2.5 sm:px-6">
      <Link to="/" className="flex items-center gap-3 rounded-full pr-3 text-sm text-dim transition-colors duration-150 ease-snappy hover:text-star" aria-label={`${CLUB_NAME}: ${t('all topics', 'அனைத்துத் தலைப்புகள்')}`}>
        <img src={`${import.meta.env.BASE_URL}tasc-logo.png`} alt="" width={48} height={42} className="h-8 w-auto" />
        <ChevronLeft className="h-4 w-4" />
        {t('Topics', 'தலைப்புகள்')}
      </Link>
      <div className="flex items-center gap-1.5">
        <LanguageToggle />
        <RoomToggle bright={room.bright} onToggle={room.toggle} className="hidden lg:block" />
      </div>
    </header>
  )
  const heading = (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <h1 className="font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-star lg:text-[2.375rem]">{t('Tonight over Thanjavur', 'இன்றிரவு தஞ்சை வானில்')}</h1>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <p className="text-lg text-dim">{t(`Night of ${nightDate(night.sunset, 'en')}`, `${nightDate(night.sunset, 'ta')} இரவு`)}</p>
        <EventCard />
      </div>
    </div>
  )

  if (wide)
    return (
      <div className="flex h-dvh flex-col overflow-hidden">
        {top}
        <main className="flex min-h-0 flex-1 flex-col px-6">
          {heading}
          <div className="mt-3 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_33%] gap-4">
            <div className="stage flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-space-700 bg-[#03040b]">
              <div className="min-h-0 flex-1 p-2"><StageFit>{picture}</StageFit></div>
              <div className="shrink-0 border-t border-space-700">{controls}</div>
            </div>
            <div className="min-h-0 overflow-hidden rounded-2xl border border-space-700 bg-space-900/75">
              <FitToScreen minWidth={0} centre={false}>{list}</FitToScreen>
            </div>
          </div>
        </main>
        <footer className="flex shrink-0 items-center justify-between gap-4 px-6 py-3">
          <DevelopedBy />
          <Link to="/topic/intro/1" className="flex h-10 items-center gap-2 rounded-full bg-star pr-3 pl-5 text-sm font-semibold text-space-950 transition-[background-color,scale] duration-150 ease-snappy hover:bg-white active:scale-[0.97]">
            {t('Start', 'தொடங்கு')}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </footer>
      </div>
    )
  return (
    <div className="h-full overflow-y-auto pb-6">
      {top}
      <main className="space-y-4 px-4">
        {heading}
        <div className="-mx-4 border-y border-space-700 bg-[#03040b]">{picture}{controls}</div>
        <div className="rounded-2xl border border-space-700 bg-space-900/75">{list}</div>
        <DevelopedBy className="pt-2" />
      </main>
    </div>
  )
}
