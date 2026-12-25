import { useState } from 'react'
import { Callout, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { Term } from '../../components/Term'
import { useLang } from '../../hooks/useLang'
import type { Bi } from './lib'
import { TamilSlide } from './TamilSlide'

type Person = { year: string; name: Bi; from: Bi; role: Bi; text: Bi }

const PEOPLE: Person[] = [
  { year: '1983', name: ['S. Chandrasekhar', 'சு. சந்திரசேகர்'], from: ['Tamil family; studied in Madras', 'தமிழ்க் குடும்பம்; சென்னையில் படித்தவர்'], role: ['Nobel Prize in Physics', 'இயற்பியல் நோபல் பரிசு'], text: ['Born in Lahore in 1910, he showed that dead stars above about 1.4 Suns must collapse further. That limit points the way to neutron stars and black holes.', '1910-இல் லாகூரில் பிறந்தவர். சுமார் 1.4 சூரிய நிறைக்கு மேற்பட்ட இறந்த விண்மீன்கள் மேலும் சுருங்க வேண்டும் என்று காட்டினார். நியூட்ரான் விண்மீன்களுக்கும் கருந்துளைகளுக்கும் வழிகாட்டியது அந்த எல்லை.'] },
  { year: '2008', name: ['Mylswamy Annadurai', 'மயில்சாமி அண்ணாதுரை'], from: ['Coimbatore district', 'கோயம்புத்தூர் மாவட்டம்'], role: ['Project director, Chandrayaan-1', 'திட்ட இயக்குநர், சந்திரயான்-1'], text: ['Led India’s first mission to the Moon. Its instruments helped find water molecules on the lunar surface.', 'இந்தியாவின் முதல் நிலவுப் பயணத்தை வழிநடத்தினார். அதன் கருவிகள் நிலவின் மேற்பரப்பில் நீர் மூலக்கூறுகளைக் கண்டறிய உதவின.'] },
  { year: '2019', name: ['M. Vanitha', 'மு. வனிதா'], from: ['Tamil Nadu', 'தமிழ்நாடு'], role: ['Project director, Chandrayaan-2', 'திட்ட இயக்குநர், சந்திரயான்-2'], text: ['Two women led this mission: Vanitha, and mission director Ritu Karidhal. The lander crashed, but the orbiter went on to study the Moon and helped guide what came next.', 'இத்திட்டத்தை இரு பெண்கள் வழிநடத்தினர்: வனிதா, பயண இயக்குநர் ரிது கரிதால். தரையிறங்கி மோதி நொறுங்கியது; ஆனால் சுற்றுக்கலன் நிலவை ஆராய்ந்து அடுத்த பயணத்துக்கு வழிகாட்டியது.'] },
  { year: '2023', name: ['P. Veeramuthuvel', 'ப. வீரமுத்துவேல்'], from: ['Villupuram', 'விழுப்புரம்'], role: ['Project director, Chandrayaan-3', 'திட்ட இயக்குநர், சந்திரயான்-3'], text: ['On 23 August 2023 his team’s lander touched down near the Moon’s south pole: a first for any country.', '2023 ஆகஸ்ட் 23 அன்று இவரது குழுவின் தரையிறங்கி நிலவின் தென் துருவத்துக்கு அருகில் இறங்கியது: எந்த நாட்டுக்கும் இதுவே முதல்முறை.'] },
  { year: '2023', name: ['Nigar Shaji', 'நிகார் ஷாஜி'], from: ['Sengottai, Tenkasi district', 'செங்கோட்டை, தென்காசி மாவட்டம்'], role: ['Project director, Aditya-L1', 'திட்ட இயக்குநர், ஆதித்யா-L1'], text: ['Led India’s first solar observatory in space. It has watched the Sun from 1.5 million km away since January 2024.', 'விண்வெளியில் இந்தியாவின் முதல் சூரிய ஆய்வகத்தை வழிநடத்தினார். 2024 ஜனவரி முதல் அது 15 லட்சம் கி.மீ தொலைவிலிருந்து சூரியனைப் பார்க்கிறது.'] },
  { year: '2025', name: ['V. Narayanan', 'வி. நாராயணன்'], from: ['near Nagercoil, Kanniyakumari district', 'நாகர்கோவில் அருகே, கன்னியாகுமரி மாவட்டம்'], role: ['Chairman of ISRO from January 2025', '2025 ஜனவரி முதல் இஸ்ரோ தலைவர்'], text: ['A rocket-engine specialist from the village of Melakattuvilai. K. Sivan, chairman from 2018 to 2022, comes from the same district.', 'மேலகாட்டுவிளை கிராமத்தைச் சேர்ந்த ராக்கெட் இயந்திர வல்லுநர். 2018 முதல் 2022 வரை தலைவராக இருந்த கை. சிவனும் இதே மாவட்டத்தவர்.'] },
]

export function PeopleSlide() {
  const { t } = useLang()
  const [idx, setIdx] = useState(3)
  const p = PEOPLE[idx]

  return (
    <TamilSlide
      title={t('From Tamil classrooms to the Moon and the Sun', 'தமிழ் வகுப்பறையிலிருந்து நிலவுக்கும் சூரியனுக்கும்')}
      lead={t('All three Chandrayaan project directors, and the leader of India’s Sun mission, come from Tamil Nadu. Meet some of them.', 'மூன்று சந்திரயான் திட்ட இயக்குநர்களும், இந்தியாவின் சூரியத் திட்டத் தலைவரும் தமிழ்நாட்டைச் சேர்ந்தவர்கள். சிலரைச் சந்திப்போம்.')}
      visual={
        <ul className="grid gap-1 rounded-2xl border border-space-700 bg-[#03040b] p-2 sm:grid-cols-2">
          {PEOPLE.map((q, i) => (
            <li key={q.name[0]}>
              <button type="button" aria-pressed={i === idx} onClick={() => setIdx(i)} className={`h-full w-full rounded-xl px-4 py-4 text-left ${i === idx ? 'bg-space-800' : 'hover:bg-space-900'}`}>
                <span className={`block font-display text-xl font-bold tabular-nums ${i === idx ? 'text-sun' : 'text-dim'}`}>{q.year}</span>
                <span className="min-w-0">
                  <span className="block font-display text-xl leading-snug font-bold text-star">{t(...q.name)}</span>
                  <span className="block text-base text-dim">{t(...q.role)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      }
      notesBeside
      panel={
        <>
          <Callout>{t(...p.name)}</Callout>
          <Panel>
            <p className="text-base text-dim">{t(...p.from)}</p>
            <p className="mt-2 text-lg leading-relaxed">{t(...p.text)}</p>
          </Panel>
          <Panel>
            <p>{t('Next: a launch site for small rockets is being built at Kulasekarapattinam. ISRO’s latest target for the first launch is 2027.', 'அடுத்து: குலசேகரன்பட்டினத்தில் சிறிய ராக்கெட்டுகளுக்கான ஏவுதளம் கட்டப்படுகிறது. முதல் ஏவுதலுக்கான இஸ்ரோவின் அண்மை இலக்கு 2027.')}</p>
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Who will be the next name on this list? Perhaps someone in this room.', 'இந்தப் பட்டியலில் அடுத்த பெயர் யாருடையது? ஒருவேளை இந்த அறையில் உள்ள ஒருவருடையதாக இருக்கலாம்.')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('Why launch from the southern tip?', 'ஏன் தென்கோடியிலிருந்து ஏவ வேண்டும்?')}>
            <p>
              {t('Rockets heading for polar orbit fly south. From Sriharikota they must bend around Sri Lanka, wasting fuel; from Kulasekarapattinam the way south is open sea, so a small rocket can carry a heavier ', 'துருவச் சுற்றுப்பாதைக்குச் செல்லும் ராக்கெட்டுகள் தெற்கே பறக்கின்றன. ஸ்ரீஹரிகோட்டாவிலிருந்து இலங்கையைச் சுற்றி வளைய வேண்டும்; எரிபொருள் வீணாகும். குலசேகரன்பட்டினத்திலிருந்து தெற்கே திறந்த கடல்; எனவே சிறிய ராக்கெட்டும் அதிக எடையுள்ள ')}
              <Term id="satellite">{t('satellite', 'செயற்கைக்கோளைச்')}</Term>
              {t('.', ' சுமக்க முடியும்.')}
            </p>
          </Advanced>
        </>
      }
    />
  )
}
