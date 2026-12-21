import { Term } from '../../components/Term'
import { useLang } from '../../hooks/useLang'
import { useWide } from '../../hooks/useWide'

const KEYS: { keys: string[]; en: string; ta: string }[] = [
  { keys: ['→', 'Page Down'], en: 'Next slide', ta: 'அடுத்த ஸ்லைடு' },
  { keys: ['←', 'Page Up'], en: 'Previous slide', ta: 'முந்தைய ஸ்லைடு' },
  { keys: ['F'], en: 'Fullscreen on or off', ta: 'முழுத்திரை ஆன் / ஆஃப்' },
  { keys: ['L'], en: 'Switch Basic and Advanced', ta: 'அடிப்படை / மேம்பட்ட நிலை மாற்று' },
  { keys: ['C'], en: 'Colours for a bright room', ta: 'வெளிச்சமான அறைக்கான நிறங்கள்' },
  { keys: ['H'], en: 'All topics', ta: 'அனைத்துத் தலைப்புகள்' },
  { keys: ['T'], en: 'Thank-you slide with club contacts', ta: 'கழகத் தொடர்புகளுடன் நன்றி ஸ்லைடு' },
  { keys: ['?'], en: 'Every shortcut, quiz keys too', ta: 'வினாடி வினா உட்பட எல்லாக் குறுக்குவழிகளும்' },
]

export function ControlsSlide() {
  const { lang, t } = useLang()
  const wide = useWide()
  return (
    <div data-frame={wide ? '' : undefined} className="flex flex-col lg:h-full">
      <h1 className="font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-star lg:text-[2.375rem]">{t('How to drive this presentation', 'இந்த விளக்கக்காட்சியை எப்படி இயக்குவது')}</h1>
      <p className="mt-1 text-[1.0625rem] leading-snug text-dim lg:min-h-[2lh]">{t('A presentation clicker works too: most send Page Up and Page Down.', 'விளக்கக்காட்சி கிளிக்கரும் வேலை செய்யும்: பெரும்பாலானவை Page Up, Page Down அனுப்புகின்றன.')}</p>
      <dl className="mt-3 grid min-h-0 flex-1 gap-x-4 gap-y-2.5 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4 lg:gap-y-3">
        {KEYS.map((k) => (
          <div key={k.en} className="flex items-center gap-5 rounded-2xl border border-space-700 bg-space-900/75 px-4 py-2.5 lg:px-5">
            <dt className="flex w-[11rem] shrink-0 gap-2">
              {k.keys.map((key) => <kbd key={key} className="grid h-12 min-w-12 shrink-0 place-items-center rounded-xl border border-b-4 border-space-600 bg-space-800 px-2.5 font-display text-base font-bold whitespace-nowrap text-star">{key}</kbd>)}
            </dt>
            <dd className={`leading-snug font-semibold text-star ${lang === 'ta' ? 'text-base' : 'text-xl'}`}>{t(k.en, k.ta)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 pb-1 text-lg text-dim">
        {lang === 'ta' ? <><Term id="galaxy" /> போலப் புள்ளிக்கோடிட்ட சொற்களின் மேல் சுட்டியை வைத்தால் அவற்றின் பொருள் தெரியும்.</> : <>Words with a dotted underline, like <Term id="galaxy" />, show a definition when you point at them.</>}
      </p>
    </div>
  )
}
