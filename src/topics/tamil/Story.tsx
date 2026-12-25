import { useState } from 'react'
import { Segmented } from '../../components/Controls'
import { Callout, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { useLang } from '../../hooks/useLang'
import type { Bi } from './lib'
import { TamilSlide } from './TamilSlide'

type Era = 'stones' | 'poems' | 'temples' | 'telescopes' | 'space'
type Event = { when: Bi; name: Bi; text: Bi; debated?: Bi }

const ERAS: { id: Era; label: Bi }[] = [
  { id: 'stones', label: ['Before writing', 'எழுத்துக்கு முன்'] },
  { id: 'poems', label: ['Sangam poems', 'சங்கப் பாடல்கள்'] },
  { id: 'temples', label: ['Temples & almanacs', 'கோயிலும் பஞ்சாங்கமும்'] },
  { id: 'telescopes', label: ['Telescopes', 'தொலைநோக்கிகள்'] },
  { id: 'space', label: ['Space age', 'விண்வெளி யுகம்'] },
]

const EVENTS: Record<Era, Event[]> = {
  stones: [
    {
      when: ['c. 2172 BCE', 'கி.மு. சுமார் 2172'],
      name: ['Iron at Mayiladumparai', 'மயிலாடும்பாறையில் இரும்பு'],
      text: ['People were living here and working iron, says the state archaeology department. They surely watched the sky, but no record of their astronomy has been found.', 'இங்கே மக்கள் வாழ்ந்து இரும்பைப் பயன்படுத்தியதாகத் தமிழ்நாடு தொல்லியல் துறை கூறுகிறது. அவர்கள் வானத்தைப் பார்த்திருப்பார்கள்; ஆனால் அவர்களின் வானியல் பற்றிய பதிவு எதுவும் கிடைக்கவில்லை.'],
      debated: ['Some archaeologists question how early iron began.', 'இரும்பு எவ்வளவு பழமையானது என்பதில் சில தொல்லியலாளர்கள் ஐயம் எழுப்புகின்றனர்.'],
    },
    {
      when: ['c. 1200–200 BCE', 'கி.மு. சுமார் 1200–200'],
      name: ['Great stones of South India', 'தென்னிந்தியப் பெருங்கற்கள்'],
      text: ['People across the south raised stone circles and standing stones. At Byse and Nilaskal in Karnataka, some stones line up with the Sun at the solstices.', 'தென்னிந்தியா முழுவதும் மக்கள் கல்வட்டங்களையும் நெடுங்கற்களையும் எழுப்பினர். கர்நாடகத்தின் பைசே, நிலஸ்கல் ஆகிய இடங்களில் சில கற்கள் கதிர்த்திருப்ப நாள் சூரியனோடு நேர்கோட்டில் அமைந்துள்ளன.'],
      debated: ['The dates and the builders’ intentions are still studied.', 'காலமும் கட்டியவர்களின் நோக்கமும் இன்னும் ஆராயப்படுகின்றன.'],
    },
    {
      when: ['c. 580 BCE', 'கி.மு. சுமார் 580'],
      name: ['A town at Keeladi', 'கீழடி நகரம்'],
      text: ['Brick buildings and pottery with letters scratched on it: signs of a town whose people could write.', 'செங்கல் கட்டடங்களும் எழுத்துப் பொறித்த பானை ஓடுகளும்: எழுதத் தெரிந்த மக்கள் வாழ்ந்த நகரத்தின் அடையாளங்கள்.'],
      debated: ['The Archaeological Survey of India has argued for a later date.', 'இந்தியத் தொல்லியல் துறை இதற்குப் பிந்தைய காலத்தை முன்வைக்கிறது.'],
    },
  ],
  poems: [
    {
      when: ['c. 100 BCE – 300 CE', 'கி.மு. சுமார் 100 – கி.பி. 300'],
      name: ['The Sangam poets', 'சங்கப் புலவர்கள்'],
      text: ['The poems name stars, planets, seasons and hours of the night. This is the earliest Tamil astronomy we can read for ourselves.', 'பாடல்கள் விண்மீன்கள், கோள்கள், பருவங்கள், இரவின் பொழுதுகளைப் பெயரிட்டுக் குறிப்பிடுகின்றன. நாம் நேரடியாகப் படிக்கக்கூடிய மிகப் பழைய தமிழ் வானியல் இதுவே.'],
      debated: ['Scholars’ dates range from 300 BCE to much later.', 'கி.மு. 300 முதல் மிகப் பிந்தைய காலம் வரை அறிஞர்கள் பல காலங்களைக் கூறுகின்றனர்.'],
    },
    {
      when: ['2nd century CE', 'கி.பி. 2-ஆம் நூற்றாண்டு'],
      name: ['A star falls for a king', 'மன்னனுக்காக விழுந்த மீன்'],
      text: ['Purananuru 229 describes a blazing object crossing the midnight sky. A 2026 study says it was most likely a fireball: a very bright meteor.', 'நள்ளிரவு வானைக் கடந்த எரியும் பொருளைப் புறநானூறு 229 விவரிக்கிறது. அது பெரும்பாலும் மிக ஒளிமிக்க எரிகல் (fireball) என்று 2026 ஆய்வு கூறுகிறது.'],
    },
    {
      when: ['634 CE?', 'கி.பி. 634?'],
      name: ['Paripadal’s planets', 'பரிபாடலின் கோள்கள்'],
      text: ['A poem about the Vaigai in flood gives the places of five planets and an eclipse. L. D. Swamikannu Pillai matched it to 17 June 634.', 'வையை வெள்ளத்தைப் பாடும் ஒரு பாடல் ஐந்து கோள்களின் இடங்களையும் ஒரு கிரகணத்தையும் தருகிறது. எல். டி. சுவாமிக்கண்ணுப் பிள்ளை இதை 634 ஜூன் 17 என்று கணித்தார்.'],
      debated: ['Not all scholars read the lines the same way.', 'அறிஞர்கள் அனைவரும் இவ்வரிகளை ஒரே மாதிரி பொருள் கொள்வதில்லை.'],
    },
  ],
  temples: [
    {
      when: ['c. 1100', 'சுமார் 1100'],
      name: ['Suryanar Kovil', 'சூரியனார் கோவில்'],
      text: ['A temple to the Sun near Kumbakonam, built under Kulottunga Chola I, with shrines for the other eight “grahas” around it.', 'கும்பகோணம் அருகே முதலாம் குலோத்துங்க சோழன் காலத்தில் கட்டப்பட்ட சூரியன் கோயில்; சுற்றிலும் மற்ற எட்டு “கிரகங்களுக்கும்” சன்னிதிகள் உள்ளன.'],
    },
    {
      when: ['c. 1282', 'சுமார் 1282'],
      name: ['The Vakyakarana', 'வாக்கியகரணம்'],
      text: ['A handbook, probably from Kanchipuram, for finding the Sun, Moon and planets with memorised sentences. Vakya almanacs still follow it.', 'மனப்பாடம் செய்த வாக்கியங்களால் சூரியன், நிலா, கோள்களின் இடத்தைக் கணிக்கும் கையேடு; காஞ்சிபுரத்தில் எழுதப்பட்டிருக்கலாம். வாக்கியப் பஞ்சாங்கங்கள் இன்றும் இதைப் பின்பற்றுகின்றன.'],
    },
    {
      when: ['1760s', '1760கள்'],
      name: ['Eclipses with shells', 'சோழிகளால் கிரகணக் கணக்கு'],
      text: ['The French astronomer Le Gentil learned how Tamil calculators predicted eclipses, using shells as counters and tables known by heart.', 'சோழிகளை வைத்தும் மனப்பாட அட்டவணைகளைக் கொண்டும் தமிழ்க் கணிதர்கள் கிரகணங்களைக் கணித்த முறையைப் பிரெஞ்சு வானியலாளர் லெ ஜாந்தீ கற்றுக்கொண்டார்.'],
    },
  ],
  telescopes: [
    {
      when: ['1786–1792', '1786–1792'],
      name: ['Madras Observatory', 'மதராஸ் வானாய்வகம்'],
      text: ['It began as William Petrie’s private observatory in 1786. The East India Company took it over, and from 1792 it stood in Madras.', '1786-இல் வில்லியம் பெட்ரியின் தனிப்பட்ட வானாய்வகமாகத் தொடங்கியது. கிழக்கிந்தியக் கம்பெனி அதை ஏற்றுக்கொண்டு 1792 முதல் மதராஸில் நடத்தியது.'],
    },
    {
      when: ['1867', '1867'],
      name: ['Ragoonatha Chary’s star', 'ரகுநாதாச்சாரியின் விண்மீன்'],
      text: ['Working at Madras, C. Ragoonatha Chary found that the star R Reticuli changes in brightness. It is often called the first modern astronomical discovery by an Indian.', 'மதராஸில் பணியாற்றிய சி. ரகுநாதாச்சாரி, R ரெடிகுலி விண்மீனின் ஒளி மாறுவதைக் கண்டறிந்தார். இது ஓர் இந்தியரின் முதல் நவீன வானியல் கண்டுபிடிப்பு என்று சொல்லப்படுகிறது.'],
    },
    {
      when: ['1899–1909', '1899–1909'],
      name: ['Kodaikanal watches the Sun', 'சூரியனைப் பார்க்கும் கொடைக்கானல்'],
      text: ['The Sun observatory was founded in 1899. In January 1909 John Evershed found gas streaming outwards in sunspots: the Evershed effect.', 'சூரிய வானாய்வகம் 1899-இல் தொடங்கியது. சூரியப் புள்ளிகளில் வாயு வெளிநோக்கிப் பாய்வதை 1909 ஜனவரியில் ஜான் எவர்ஷெட் கண்டறிந்தார்: எவர்ஷெட் விளைவு.'],
    },
    {
      when: ['1930', '1930'],
      name: ['Chandrasekhar’s limit', 'சந்திரசேகர் எல்லை'],
      text: ['Fresh from Presidency College, Madras, S. Chandrasekhar worked out that a white dwarf cannot be heavier than about 1.4 Suns. He shared the 1983 Nobel Prize.', 'சென்னை மாநிலக் கல்லூரியில் படித்து முடித்த சு. சந்திரசேகர், வெண்குறுமீன் சுமார் 1.4 சூரிய நிறையைத் தாண்ட முடியாது என்று கணித்தார். 1983 நோபல் பரிசைப் பகிர்ந்துகொண்டார்.'],
    },
  ],
  space: [
    {
      when: ['1968–1986', '1968–1986'],
      name: ['Kavalur and Ooty', 'காவலூரும் உதகையும்'],
      text: ['Observing began at Kavalur in 1968. The giant Ooty Radio Telescope followed in 1970, and Kavalur’s 2.3 m telescope in 1986.', 'காவலூரில் 1968-இல் வான்நோக்கல் தொடங்கியது. 1970-இல் பெரிய உதகை வானொலித் தொலைநோக்கியும் 1986-இல் காவலூரின் 2.3 மீ தொலைநோக்கியும் வந்தன.'],
    },
    {
      when: ['2008–2024', '2008–2024'],
      name: ['To the Moon and the Sun', 'நிலவுக்கும் சூரியனுக்கும்'],
      text: ['The project directors of Chandrayaan-1, 2 and 3 and of the Sun mission Aditya-L1 all come from Tamil Nadu.', 'சந்திரயான்-1, 2, 3 மற்றும் சூரியத் திட்டமான ஆதித்யா-L1 ஆகியவற்றின் திட்ட இயக்குநர்கள் அனைவரும் தமிழ்நாட்டைச் சேர்ந்தவர்கள்.'],
    },
    {
      when: ['February 2026', 'பிப்ரவரி 2026'],
      name: ['Kolli Hills Dark Sky Park', 'கொல்லிமலை இருள்வானப் பூங்கா'],
      text: ['Tamil Nadu’s first dark sky park opened, keeping artificial light away so that everyone can see the stars.', 'தமிழ்நாட்டின் முதல் இருள்வானப் பூங்கா திறக்கப்பட்டது: எல்லோரும் விண்மீன்களைப் பார்க்கும்படி செயற்கை ஒளி விலக்கி வைக்கப்படுகிறது.'],
    },
    {
      when: ['Expected 2027', '2027-இல் எதிர்பார்ப்பு'],
      name: ['A spaceport on the Tamil coast', 'தமிழகக் கடற்கரையில் ஏவுதளம்'],
      text: ['ISRO is building a launch site for small satellites at Kulasekarapattinam, Thoothukudi district.', 'தூத்துக்குடி மாவட்டம் குலசேகரன்பட்டினத்தில் சிறிய செயற்கைக்கோள்களுக்கான ஏவுதளத்தை இஸ்ரோ கட்டி வருகிறது.'],
      debated: ['As of late 2026 it is still being built, so the date may change.', '2026 இறுதி நிலவரப்படி இது இன்னும் கட்டப்படுகிறது; தேதி மாறலாம்.'],
    },
  ],
}

export function StorySlide() {
  const { t } = useLang()
  const [era, setEra] = useState<Era>('stones')
  const [idx, setIdx] = useState(0)
  const events = EVENTS[era]
  const ev = events[idx]

  return (
    <TamilSlide
      title={t('Four thousand years under one sky', 'ஒரே வானத்தின் கீழ் நான்காயிரம் ஆண்டுகள்')}
      lead={t('From iron-age villages to Moon landings: pick an age, then an event. A dashed ring means scholars still debate it.', 'இரும்புக் கால ஊர்கள் முதல் நிலவுப் பயணங்கள் வரை: ஒரு காலத்தையும் பிறகு ஒரு நிகழ்வையும் தேர்ந்தெடுங்கள். கோடிட்ட வளையம் என்றால், அறிஞர்கள் இன்னும் விவாதிக்கிறார்கள்.')}
      visual={
        <div className="space-y-4 rounded-2xl border border-space-700 bg-[#03040b] p-4 sm:p-5">
          <Segmented
            label={t('Age', 'காலம்')}
            value={era}
            options={ERAS.map((e) => ({ value: e.id, label: t(...e.label) }))}
            onChange={(e) => {
              setEra(e)
              setIdx(0)
            }}
          />
          <ol className="relative">
            <span aria-hidden="true" className="absolute top-6 bottom-6 left-[1.45rem] w-0.5 bg-space-600" />
            {events.map((e, i) => (
              <li key={e.name[0]}>
                <button
                  type="button"
                  aria-current={i === idx ? 'step' : undefined}
                  onClick={() => setIdx(i)}
                  className={`relative flex w-full items-center gap-4 rounded-xl px-3 py-2.5 text-left ${i === idx ? 'bg-space-800' : 'hover:bg-space-900'}`}
                >
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-sun ${e.debated ? 'border-dashed' : ''} bg-[#03040b]`}>
                    {i === idx && <span className="block h-3 w-3 rounded-full bg-sun" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base text-dim tabular-nums">{t(...e.when)}</span>
                    <span className="block font-display text-xl leading-snug font-bold text-star">{t(...e.name)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      }
      notesBeside
      panel={
        <>
          <Callout>{t(...ev.when)} · {t(...ev.name)}</Callout>
          <Panel>
            <p className="text-lg leading-relaxed">{t(...ev.text)}</p>
            {ev.debated && (
              <p className="mt-3 border-t border-space-700 pt-3 text-base text-dim">
                <strong className="text-star">{t('Still debated: ', 'விவாதத்தில் உள்ளது: ')}</strong>
                {t(...ev.debated)}
              </p>
            )}
          </Panel>
          <BasicOnly>
            <Panel><p className="text-dim">{t('Question for the class: how do we know what people knew before they wrote anything down?', 'வகுப்புக்கு ஒரு கேள்வி: எழுத்து வருவதற்கு முன் மக்களுக்கு என்ன தெரிந்திருந்தது என்பதை நாம் எப்படி அறிகிறோம்?')}</p></Panel>
          </BasicOnly>
          <Advanced title={t('Weighing evidence', 'சான்றுகளை எடைபோடுதல்')}>
            <p>{t('A site can be old without telling us about astronomy. For Tamil astronomy, the direct evidence begins with the Sangam poems; anything earlier is inferred from objects and stones.', 'ஓர் இடம் பழமையானது என்பதால் மட்டும் அது வானியலைப் பற்றிச் சொல்வதில்லை. தமிழ் வானியலுக்கு நேரடிச் சான்று சங்கப் பாடல்களில்தான் தொடங்குகிறது; அதற்கு முந்தையவை பொருட்களிலிருந்தும் கற்களிலிருந்தும் ஊகிக்கப்பட்டவை.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
