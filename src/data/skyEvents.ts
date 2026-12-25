import type { SkyBody } from '../lib/sky'
import type { Bi } from '../topics/tamil/lib'

const DAY = 86_400_000
const IST = 330 * 60_000

export type SkyEvent = {
  id: string
  /** The moment the picture shows, in Indian time. The countdown runs to this day. */
  at: number
  title: Bi
  when: Bi
  how: Bi
  /** What the picture is about: a body to find, a meteor shower's radiant (right ascension, declination), or a scene of its own. */
  show: { body: Exclude<SkyBody, 'sun'>; beside?: Exclude<SkyBody, 'sun'> } | { radiant: readonly [ra: number, dec: number] } | 'eclipse' | 'zero-shadow'
  /** Shown in place of "no equipment needed". */
  warn?: Bi
  /** The slide that explains it, as topic/slide id. */
  lesson?: readonly [topic: string, slide: string]
}

const ist = (s: string) => Date.parse(`${s}+05:30`)
const DARK: Bi = ['before dawn', 'விடியலுக்கு முன்']
const EVENING: Bi = ['after sunset', 'சூரிய மறைவுக்குப் பின்']
const ALL_NIGHT: Bi = ['all night', 'இரவு முழுவதும்']

/**
 * What can be seen from Thanjavur in 2027. Dates, times and directions are our own calculation, made twice by
 * separate methods (planets: JPL approximate orbits; Sun and Moon: Meeus, "Astronomical Algorithms"). Meteor
 * showers: usual dates and radiants. The Geminids are left out because the full Moon drowns them this year.
 */
export const SKY_YEAR = 2027
export const SKY_EVENTS: readonly SkyEvent[] = [
  { id: 'quadrantids', at: ist('2027-01-04T05:00'), title: ['Quadrantid meteors', 'குவாட்ரான்டிட் விண்கல் மழை'], when: DARK, how: ['Look north from a dark place. Give your eyes 20 minutes to get used to the dark.', 'இருளான இடத்திலிருந்து வடக்கே பாருங்கள். கண்கள் இருளுக்குப் பழக 20 நிமிடம் ஆகும்.'], show: { radiant: [230, 49.5] } },
  { id: 'big-moon', at: ist('2027-01-22T19:30'), title: ['Biggest full Moon', 'பெரிய முழு நிலா'], when: EVENING, how: ['The Moon is close to Earth, so this full Moon looks the largest of the year. Look east.', 'நிலா பூமிக்கு அருகில் இருப்பதால், ஆண்டின் மிகப் பெரிய முழு நிலாவாகத் தெரியும். கிழக்கே பாருங்கள்.'], show: { body: 'moon' }, lesson: ['earth-moon-sun', 'moon-phases'] },
  { id: 'jupiter', at: ist('2027-02-11T21:00'), title: ['Jupiter at its brightest', 'பிரகாசமான வியாழன்'], when: ALL_NIGHT, how: ['Jupiter is opposite the Sun and up all night. Binoculars held steady can show its four big moons.', 'சூரியனுக்கு எதிர்த்திசையில் இரவு முழுவதும் தெரியும். இருகண்ணோக்கியை அசையாமல் பிடித்தால் நான்கு பெரிய நிலாக்களைக் காணலாம்.'], show: { body: 'jupiter' }, lesson: ['solar-system', 'orrery'] },
  { id: 'mars', at: ist('2027-02-19T21:00'), title: ['Mars at its brightest', 'பிரகாசமான செவ்வாய்'], when: ALL_NIGHT, how: ['Look for a steady orange light. Mars comes this close only about every 26 months.', 'ஆரஞ்சு நிறத்தில், மின்னாமல் ஒளிரும். செவ்வாய் இப்படி அருகே வருவது சுமார் 26 மாதங்களுக்கு ஒருமுறை.'], show: { body: 'mars' }, lesson: ['solar-system', 'orrery'] },
  { id: 'moon-jupiter', at: ist('2027-04-15T20:00'), title: ['Moon beside Jupiter', 'நிலா அருகே வியாழன்'], when: ['in the evening', 'மாலையில்'], how: ['Look almost straight up. The bright point beside the Moon is Jupiter.', 'ஏறக்குறைய தலைக்கு நேர் மேலே பாருங்கள். நிலாவுக்கு அருகில் உள்ள ஒளிப்புள்ளி வியாழன்.'], show: { body: 'moon', beside: 'jupiter' } },
  { id: 'zero-shadow-1', at: ist('2027-04-18T12:12'), title: ['Zero Shadow Day', 'நிழலில்லா நாள்'], when: ['12:12 pm', 'பகல் 12:12'], how: ['The Sun is straight overhead. The shadow of an upright bottle hides under it.', 'சூரியன் தலைக்கு நேர் மேலே இருக்கும். நேராக நிற்கும் புட்டியின் நிழல் அதன் அடியிலேயே மறையும்.'], show: 'zero-shadow', warn: ['Watch the shadow, never the Sun.', 'நிழலை மட்டும் பாருங்கள்; சூரியனை நேரடியாகப் பார்க்காதீர்கள்.'], lesson: ['tamil-astronomy', 'shadow'] },
  { id: 'eta-aquariids', at: ist('2027-05-06T04:30'), title: ['Eta Aquariid meteors', 'ஈட்டா அக்வாரிட் விண்கல் மழை'], when: DARK, how: ['Look east. These are bits of dust from Halley’s comet, and there is no moonlight this year.', 'கிழக்கே பாருங்கள். இவை ஹாலி வால்மீனின் தூசுத் துகள்கள். இந்த ஆண்டு நிலவொளி இடையூறு இல்லை.'], show: { radiant: [338, -1] } },
  { id: 'venus-saturn', at: ist('2027-05-08T05:15'), title: ['Venus beside Saturn', 'வெள்ளி அருகே சனி'], when: DARK, how: ['Look low in the east. Venus is the brighter one.', 'கிழக்கே அடிவானத்துக்குச் சற்று மேலே பாருங்கள். அதிகப் பிரகாசமானது வெள்ளி.'], show: { body: 'venus', beside: 'saturn' } },
  { id: 'eclipse', at: ist('2027-08-02T16:55'), title: ['Partial solar eclipse', 'பகுதி சூரிய கிரகணம்'], when: ['4:02 to 5:47 pm', 'மாலை 4:02 முதல் 5:47 வரை'], how: ['Look west. At 4:55 pm the Moon covers about half of the Sun’s width.', 'மேற்கே நிகழும். மாலை 4:55 மணிக்குச் சூரியனின் விட்டத்தில் சுமார் பாதியை நிலா மறைக்கும்.'], show: 'eclipse', warn: ['Never look without certified eclipse glasses.', 'கிரகணக் கண்ணாடி இல்லாமல் சூரியனைப் பார்க்காதீர்கள்.'], lesson: ['earth-moon-sun', 'eclipses'] },
  { id: 'perseids', at: ist('2027-08-13T04:15'), title: ['Perseid meteors', 'பெர்சீட் விண்கல் மழை'], when: ['after 2:30 am', 'அதிகாலை 2:30-க்குப் பின்'], how: ['Wait for the Moon to set, then look north.', 'நிலா மறைந்த பிறகு வடக்கே பாருங்கள்.'], show: { radiant: [48, 58] } },
  { id: 'zero-shadow-2', at: ist('2027-08-25T12:15'), title: ['Zero Shadow Day', 'நிழலில்லா நாள்'], when: ['12:15 pm', 'பகல் 12:15'], how: ['The second one of the year, as the Sun moves back south.', 'சூரியன் தெற்கே திரும்பும் வழியில், ஆண்டின் இரண்டாவது நிழலில்லா நாள்.'], show: 'zero-shadow', warn: ['Watch the shadow, never the Sun.', 'நிழலை மட்டும் பாருங்கள்; சூரியனை நேரடியாகப் பார்க்காதீர்கள்.'], lesson: ['tamil-astronomy', 'shadow'] },
  { id: 'saturn', at: ist('2027-10-18T21:00'), title: ['Saturn at its brightest', 'பிரகாசமான சனி'], when: ALL_NIGHT, how: ['Look east after dark. A small telescope shows the rings.', 'இருட்டிய பின் கிழக்கே பாருங்கள். சிறிய தொலைநோக்கியில் வளையங்கள் தெரியும்.'], show: { body: 'saturn' }, lesson: ['solar-system', 'orrery'] },
  { id: 'venus-mars', at: ist('2027-11-25T18:30'), title: ['Venus beside Mars', 'வெள்ளி அருகே செவ்வாய்'], when: EVENING, how: ['Look low in the south-west. Venus is far brighter; Mars is the small orange point beside it.', 'தென்மேற்கே அடிவானத்துக்குச் சற்று மேலே பாருங்கள். வெள்ளி மிகப் பிரகாசமானது; அருகே சிறிய ஆரஞ்சுப் புள்ளியாகச் செவ்வாய்.'], show: { body: 'venus', beside: 'mars' } },
  { id: 'moon-mars', at: ist('2027-12-29T18:40'), title: ['Moon beside Mars', 'நிலா அருகே செவ்வாய்'], when: EVENING, how: ['Look low in the south-west soon after sunset. The thin crescent Moon has Mars beside it.', 'சூரியன் மறைந்தவுடன் தென்மேற்கே தாழ்வாகப் பாருங்கள். மெல்லிய பிறைநிலாவுக்கு அருகில் செவ்வாய் தெரியும்.'], show: { body: 'moon', beside: 'mars' } },
]

/** The Indian date on which each full Moon falls. */
export const FULL_MOONS = ['01-22', '02-21', '03-22', '04-21', '05-20', '06-19', '07-18', '08-17', '09-16', '10-15', '11-14', '12-13'].map((d) => ist(`${SKY_YEAR}-${d}T12:00`))

const dayOf = (ms: number) => Math.floor((ms + IST) / DAY)
/** Whole days from today to the event in India: 0 today, negative once it is over. */
export const daysTo = (event: SkyEvent, now: number) => dayOf(event.at) - dayOf(now)
/** The next event, counting today's, or undefined when the year is over. */
export const nextEvent = (now: number) => SKY_EVENTS.find((e) => daysTo(e, now) >= 0)

export const countdown = (days: number): Bi =>
  days < 0 ? ['Over', 'முடிந்தது'] : days === 0 ? ['Today', 'இன்று'] : days === 1 ? ['Tomorrow', 'நாளை'] : [`In ${days} days`, `இன்னும் ${days} நாட்கள்`]

/** "22 January" in Indian time. */
export const longDate = (ms: number, lang: 'en' | 'ta') => {
  const part = (options: Intl.DateTimeFormatOptions) => new Date(ms).toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-GB', { ...options, timeZone: 'Asia/Kolkata' })
  const [day, month] = [part({ day: 'numeric' }), part({ month: 'long' })]
  return lang === 'ta' ? `${month} ${day}` : `${day} ${month}`
}
/** "22 Jan" in Indian time. */
export const shortDate = (ms: number, lang: 'en' | 'ta') => new Date(ms).toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' })
