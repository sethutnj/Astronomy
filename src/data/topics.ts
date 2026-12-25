import { createElement, type ComponentType } from 'react'
import { Quiz } from '../components/Quiz'
import { quizzes } from './quizzes'
import { quizzesTa } from './quizzes.ta'
import { blackHolesSlides } from '../topics/black-holes'
import { ClosingSlide } from '../topics/closing/Closing'
import { cosmologySlides } from '../topics/cosmology'
import { earthMoonSunSlides } from '../topics/earth-moon-sun'
import { explorationSlides } from '../topics/exploration'
import { galaxiesSlides } from '../topics/galaxies'
import { ControlsSlide } from '../topics/intro/ControlsGuide'
import { WelcomeSlide } from '../topics/intro/Welcome'
import { lightSlides } from '../topics/light'
import { nightSkySlides } from '../topics/night-sky'
import { orbitsSlides } from '../topics/orbits'
import { scaleSlides } from '../topics/scale'
import { solarSystemSlides } from '../topics/solar-system'
import { solsticeSlides } from '../topics/solstice'
import { starsSlides } from '../topics/stars'
import { takkolamSlides } from '../topics/takkolam'
import { tamilSlides } from '../topics/tamil'
import { telescopeSlides } from '../topics/telescope'

export type Slide = { id: string; title: string; Component: ComponentType }

export type Topic = {
  id: string
  number: number
  title: string
  tagline: string
  /** Tamil title and tagline. */
  titleTa: string
  taglineTa: string
  /** Accent colour used on cards and progress indicators. */
  accent: string
  /** Build phase this topic arrives in. */
  phase: number
  /** Interactive pieces planned for this topic. */
  demos: string[]
  /** Present once the topic is built; until then a "coming soon" slide is shown. */
  slides?: Slide[]
}

const baseTopics: Topic[] = [
  {
    id: 'intro',
    number: 0,
    title: 'Welcome',
    tagline: 'Meet TASC, and see how to use this presentation.',
    titleTa: 'வரவேற்பு',
    taglineTa: 'TASC அறிமுகம், இந்த விளக்கக்காட்சியை எப்படிப் பயன்படுத்துவது.',
    accent: '#ffb347',
    phase: 1,
    demos: [],
    slides: [
      { id: 'welcome', title: 'Explore the Universe with TASC', Component: WelcomeSlide },
      { id: 'controls', title: 'Presenter controls', Component: ControlsSlide },
    ],
  },
  {
    id: 'earth-moon-sun',
    number: 1,
    title: 'Earth, Moon & Sun',
    tagline: 'Day and night, seasons, Moon phases and eclipses.',
    titleTa: 'பூமி, நிலா & சூரியன்',
    taglineTa: 'பகலும் இரவும், பருவகாலங்கள், நிலவின் பிறைகள், கிரகணங்கள்.',
    accent: '#6ec3ff',
    phase: 2,
    demos: ['Day and night on a spinning Earth', 'Seasons with an axial-tilt slider', 'Moon phases explorer', 'Solar and lunar eclipses'],
    slides: earthMoonSunSlides,
  },
  {
    id: 'solar-system',
    number: 2,
    title: 'The Solar System',
    tagline: 'A 3D tour of the Sun, planets and their true scale.',
    titleTa: 'சூரியக் குடும்பம்',
    taglineTa: 'சூரியன், கோள்கள், அவற்றின் உண்மையான அளவுகள்: ஒரு 3D சுற்றுலா.',
    accent: '#ff8a5c',
    phase: 2,
    demos: ['3D orrery with planet fact cards', 'True size vs true distance switch', 'Planet comparison'],
    slides: solarSystemSlides,
  },
  {
    id: 'orbits',
    number: 3,
    title: 'Orbits & Gravity',
    tagline: "Kepler's laws and why things stay in orbit.",
    titleTa: 'சுற்றுப்பாதைகள் & ஈர்ப்பு',
    taglineTa: 'கெப்ளரின் விதிகளும், பொருட்கள் ஏன் சுற்றுப்பாதையில் நிலைக்கின்றன என்பதும்.',
    accent: '#f472b6',
    phase: 3,
    demos: ["Kepler's 3 laws with equal-area sweep", 'Orbit sandbox: launch your own satellite', 'Newton’s cannonball'],
    slides: orbitsSlides,
  },
  {
    id: 'night-sky',
    number: 4,
    title: 'The Night Sky',
    tagline: 'Constellations, the celestial sphere and moving stars.',
    titleTa: 'இரவு வானம்',
    taglineTa: 'விண்மீன் கூட்டங்கள், வான்கோளம், நகரும் விண்மீன்கள்.',
    accent: '#a5b4fc',
    phase: 3,
    demos: ['Celestial sphere model', 'Constellation viewer', 'Star trails: why the sky turns'],
    slides: nightSkySlides,
  },
  {
    id: 'light',
    number: 5,
    title: 'Light & Telescopes',
    tagline: 'How light carries information across the cosmos.',
    titleTa: 'ஒளி & தொலைநோக்கிகள்',
    taglineTa: 'ஒளி பிரபஞ்சம் முழுவதும் தகவலை எப்படிச் சுமந்து வருகிறது.',
    accent: '#facc15',
    phase: 3,
    demos: ['Electromagnetic spectrum explorer', 'Spectral lines of elements', 'Doppler shift and redshift', 'Telescope types'],
    slides: lightSlides,
  },
  {
    id: 'stars',
    number: 6,
    title: 'Stars',
    tagline: 'Colours, temperatures and the life cycle of stars.',
    titleTa: 'விண்மீன்கள்',
    taglineTa: 'விண்மீன்களின் நிறங்கள், வெப்பநிலைகள், வாழ்க்கைச் சுழற்சி.',
    accent: '#fb7185',
    phase: 2,
    demos: ['Star colour vs temperature', 'Life cycle of a star by mass', 'Interactive HR diagram'],
    slides: starsSlides,
  },
  {
    id: 'black-holes-exoplanets',
    number: 7,
    title: 'Black Holes & Exoplanets',
    tagline: 'Extreme gravity, and worlds around other stars.',
    titleTa: 'கருந்துளைகள் & புறக்கோள்கள்',
    taglineTa: 'தீவிர ஈர்ப்பு விசையும், பிற விண்மீன்களைச் சுற்றும் உலகங்களும்.',
    accent: '#c084fc',
    phase: 4,
    demos: ['Squeeze a star into a black hole', 'Gravitational lensing', 'Transit method light curve'],
    slides: blackHolesSlides,
  },
  {
    id: 'galaxies',
    number: 8,
    title: 'Galaxies',
    tagline: 'The Milky Way, our place in it, and galaxy types.',
    titleTa: 'விண்மீன் திரள்கள்',
    taglineTa: 'பால்வீதி, அதில் நமது இடம், விண்மீன் திரள்களின் வகைகள்.',
    accent: '#38bdf8',
    phase: 4,
    demos: ['Milky Way: where are we?', "Hubble's tuning fork", 'Colliding galaxies'],
    slides: galaxiesSlides,
  },
  {
    id: 'cosmology',
    number: 9,
    title: 'Cosmology',
    tagline: 'The Big Bang, the expanding universe and dark energy.',
    titleTa: 'அண்டவியல்',
    taglineTa: 'பெருவெடிப்பு, விரிவடையும் பிரபஞ்சம், இருண்ட ஆற்றல்.',
    accent: '#4ade9b',
    phase: 4,
    demos: ['Big Bang timeline and cosmic calendar', "Expanding Universe and Hubble's law", 'Dark matter and dark energy'],
    slides: cosmologySlides,
  },
  {
    id: 'scale',
    number: 10,
    title: 'Scale of the Universe',
    tagline: 'Zoom from Earth to the edge of the observable universe.',
    titleTa: 'பிரபஞ்சத்தின் அளவு',
    taglineTa: 'பூமியிலிருந்து காணக்கூடிய பிரபஞ்சத்தின் விளிம்பு வரை பெரிதாக்கிப் பாருங்கள்.',
    accent: '#fbbf24',
    phase: 4,
    demos: ['Continuous powers-of-ten zoom'],
    slides: scaleSlides,
  },
  {
    id: 'exploration',
    number: 11,
    title: 'Space Exploration',
    tagline: 'Rockets, missions and humans in space.',
    titleTa: 'விண்வெளி ஆய்வு',
    taglineTa: 'ராக்கெட்டுகள், விண்வெளிப் பயணங்கள், விண்வெளியில் மனிதர்கள்.',
    accent: '#94a3b8',
    phase: 4,
    demos: ['Mission timeline', 'Rocket staging', 'Orbits and life on the ISS'],
    slides: explorationSlides,
  },
  {
    id: 'tamil-astronomy',
    number: 12,
    title: 'Tamil Astronomy',
    tagline: 'From Sangam sky poems to Chandrayaan.',
    titleTa: 'தமிழர் வானியல்',
    taglineTa: 'சங்கப் பாடல்களின் வானம் முதல் சந்திரயான் வரை.',
    accent: '#f47721',
    phase: 6,
    demos: ['4,000-year story', 'Sunrise stones', 'Falling star of Purananuru 229', 'Paripadal sky map', 'Vakya decoder', 'Shadow stick', 'Observatory map'],
    slides: tamilSlides,
  },
]

/** Every built topic that has questions ends with a quick quiz slide. */
function withQuiz(t: Topic): Topic {
  const questions = quizzes[t.id]
  if (!questions || !t.slides) return t
  const QuizSlide = () => createElement(Quiz, { topicId: t.id, title: t.title, titleTa: t.titleTa, questions, questionsTa: quizzesTa[t.id as keyof typeof quizzesTa], accent: t.accent })
  return { ...t, slides: [...t.slides, { id: 'quiz', title: 'Quick quiz', Component: QuizSlide }] }
}

export const topics = baseTopics.map(withQuiz)

/** The thank-you slide. It ends the presentation but is not a topic, so it is not in `topics` or on the home page's list. */
export const closing: Topic = {
  id: 'thank-you',
  number: topics.length,
  title: 'Thank you',
  tagline: '',
  titleTa: 'நன்றி',
  taglineTa: '',
  accent: '#f47721',
  phase: 6,
  demos: [],
  slides: [{ id: 'thank-you', title: 'Thank you', Component: ClosingSlide }],
}

/** The concepts page (/concept): each entry is everything about one thing, a short set of slides of its own outside the course order. Its parts are named in topics/concept/parts.ts. */
export const concepts: Topic[] = [
  {
    id: 'telescope',
    number: topics.length + 3,
    title: 'The telescope',
    tagline: 'What it does, who made it, and what you will see.',
    titleTa: 'தொலைநோக்கி',
    taglineTa: 'என்ன செய்கிறது, யார் உருவாக்கியது, என்ன தெரியும்.',
    accent: '#8cc8ff',
    phase: 6,
    demos: [],
    slides: telescopeSlides,
  },
  {
    id: 'takkolam-eclipse',
    number: topics.length + 2,
    title: 'Chola inscriptions',
    tagline: 'Eclipses recorded on temple walls, and what they tell us.',
    titleTa: 'சோழர் கல்வெட்டுகள்',
    taglineTa: 'கோயில் சுவர்களில் பதிவான கிரகணங்களும் அவை சொல்லும் செய்தியும்.',
    accent: '#ff8a3d',
    phase: 6,
    demos: [],
    slides: takkolamSlides,
  },
  {
    id: 'solstice-sunrise',
    number: topics.length + 1,
    title: 'Sun stones',
    tagline: 'Do three stones near Kalaiyarkovil mark the sunrise?',
    titleTa: 'சூரியக் கற்கள்',
    taglineTa: 'காளையார்கோவில் அருகே உள்ள மூன்று கற்கள் சூரிய உதயத்தைக் குறிக்கின்றனவா?',
    accent: '#ffb347',
    phase: 6,
    demos: [],
    slides: solsticeSlides,
  },
]
export const isConcept = (topicId: string) => concepts.some((c) => c.id === topicId)

export const slideCount = (topic: Topic) => topic.slides?.length ?? 1

/** The topic's title and tagline in the chosen language. */
export const topicText = (t: Topic, lang: 'en' | 'ta') =>
  lang === 'ta' ? { title: t.titleTa, tagline: t.taglineTa } : { title: t.title, tagline: t.tagline }

/** Every slide of every topic, in presentation order. */
export const deck = [...topics, closing].flatMap((t) =>
  Array.from({ length: slideCount(t) }, (_, index) => ({ topicId: t.id, index })),
)

/** The slides that Back and Next step through from a given topic. */
const conceptDecks = new Map(concepts.map((c) => [c.id, Array.from({ length: slideCount(c) }, (_, index) => ({ topicId: c.id, index }))]))
export const deckOf = (topicId: string) => conceptDecks.get(topicId) ?? deck

/** Address of the slide `delta` places along from this one, if there is one. */
export function pathFrom(topicId: string, index: number, delta: 1 | -1): string | undefined {
  const stops = deckOf(topicId)
  const target = stops[stops.findIndex((d) => d.topicId === topicId && d.index === index) + delta]
  return target && `/topic/${target.topicId}/${target.index + 1}`
}

export const findTopic = (id: string) => [...topics, closing, ...concepts].find((t) => t.id === id)

export const pad = (n: number) => String(n).padStart(2, '0')
