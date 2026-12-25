import type { Bi } from '../topics/tamil/lib'

export type Activity = {
  topic: string
  title: Bi
  time: Bi
  need: Bi
  steps: readonly Bi[]
  /** What the student should notice, and why. */
  find: Bi
  safety?: Bi
}

/** One simple thing to do at home for each topic, with things found in most houses. */
export const ACTIVITIES: readonly Activity[] = [
  {
    topic: 'earth-moon-sun',
    title: ['Follow the Moon for two weeks', 'இரண்டு வாரம் நிலாவைப் பின்தொடருங்கள்'],
    time: ['5 minutes each evening', 'தினமும் மாலை 5 நிமிடம்'],
    need: ['Paper and a pencil', 'தாள், பென்சில்'],
    steps: [
      ['Start two days after new Moon.', 'அமாவாசை முடிந்து இரண்டாம் நாள் தொடங்குங்கள்.'],
      ['Stand at the same place at the same time every evening, just after sunset.', 'தினமும் சூரியன் மறைந்தவுடன், ஒரே நேரத்தில் ஒரே இடத்தில் நில்லுங்கள்.'],
      ['Draw the shape of the Moon and what it stands above: a tree, a house, a tower.', 'நிலாவின் வடிவத்தையும், அது எதற்கு மேலே நிற்கிறது என்பதையும் வரையுங்கள்: மரம், வீடு, கோபுரம்.'],
    ],
    find: ['The Moon grows and stands further east each evening, because it is going round Earth.', 'நிலா வளர்ந்துகொண்டே ஒவ்வொரு மாலையும் இன்னும் கிழக்கே தெரியும். அது பூமியைச் சுற்றி வருவதே காரணம்.'],
  },
  {
    topic: 'solar-system',
    title: ['The Solar System in a playground', 'விளையாட்டுத் திடலில் சூரியக் குடும்பம்'],
    time: ['30 minutes, with friends', 'நண்பர்களுடன் 30 நிமிடம்'],
    need: ['A football, 2 peppercorns, 2 mustard seeds and a lime', 'கால்பந்து, 2 மிளகு, 2 கடுகு, ஒரு சிறிய எலுமிச்சை'],
    steps: [
      ['Put the football down. It is the Sun.', 'கால்பந்தைக் கீழே வையுங்கள். அதுதான் சூரியன்.'],
      ['Take long steps of about 1 metre. Leave a mustard seed at 9 steps (Mercury) and a peppercorn at 17 (Venus).', 'சுமார் 1 மீட்டர் நீளமுள்ள அடிகளாக நடங்கள். 9-ஆம் அடியில் கடுகு (புதன்), 17-இல் மிளகு (வெள்ளி) வையுங்கள்.'],
      ['Leave the other peppercorn at 24 steps (Earth) and the other mustard seed at 36 (Mars).', '24-இல் இன்னொரு மிளகு (பூமி), 36-இல் இன்னொரு கடுகு (செவ்வாய்) வையுங்கள்.'],
      ['If there is room, carry the lime to 123 steps (Jupiter).', 'இடம் இருந்தால் எலுமிச்சையை 123-ஆம் அடிக்குக் கொண்டு செல்லுங்கள் (வியாழன்).'],
    ],
    find: ['Look back at the football from Earth. Space is mostly empty.', 'பூமியிலிருந்து கால்பந்தைத் திரும்பிப் பாருங்கள். விண்வெளி பெரும்பாலும் வெற்றிடமே.'],
    safety: ['Use a playground, not a road.', 'திடலில் மட்டும் செய்யுங்கள்; சாலையில் வேண்டாம்.'],
  },
  {
    topic: 'orbits',
    title: ['Draw an orbit like Kepler', 'கெப்ளர் போல ஒரு சுற்றுப்பாதை வரையுங்கள்'],
    time: ['15 minutes', '15 நிமிடம்'],
    need: ['Cardboard, paper, 2 drawing pins, thread and a pencil', 'அட்டை, தாள், 2 குண்டூசி, நூல், பென்சில்'],
    steps: [
      ['Lay the paper on the cardboard and push in the two pins, 5 cm apart.', 'அட்டையின் மேல் தாளை வைத்து, 5 செ.மீ. இடைவெளியில் இரு ஊசிகளைக் குத்துங்கள்.'],
      ['Tie the thread into a loop about 10 cm long and put it round both pins.', 'நூலைச் சுமார் 10 செ.மீ. நீள வளையமாகக் கட்டி, இரு ஊசிகளையும் சுற்றி மாட்டுங்கள்.'],
      ['Pull the loop tight with the pencil and draw all the way round.', 'பென்சிலால் வளையத்தை இறுக்கி இழுத்தபடி முழுச் சுற்று வரையுங்கள்.'],
      ['Move the pins closer and draw again.', 'ஊசிகளை அருகில் வைத்து மீண்டும் வரையுங்கள்.'],
    ],
    find: ['You drew an ellipse. The Sun sits at one pin and nothing at the other. Pins close together make almost a circle, like Earth’s orbit.', 'நீங்கள் வரைந்தது நீள்வட்டம். ஓர் ஊசியின் இடத்தில் சூரியன்; மற்றொன்றில் எதுவும் இல்லை. ஊசிகள் நெருங்கினால் பூமியின் பாதை போல ஏறக்குறைய வட்டமாகும்.'],
    safety: ['Mind the pins. Put them away after.', 'ஊசிகளைக் கவனமாகக் கையாண்டு, முடிந்ததும் எடுத்து வையுங்கள்.'],
  },
  {
    topic: 'night-sky',
    title: ['Measure the Pole Star with your fist', 'கை முட்டியால் துருவ விண்மீனை அளவிடுங்கள்'],
    time: ['15 minutes on a clear night', 'தெளிவான இரவில் 15 நிமிடம்'],
    need: ['An open view to the north', 'வடக்கே மறைப்பில்லாத இடம்'],
    steps: [
      ['Face north. A phone compass will help.', 'வடக்கே திரும்புங்கள். கைபேசியின் திசைகாட்டி உதவும்.'],
      ['Stretch out one arm and rest your fist on the horizon. A fist is about 10° tall.', 'கையை நீட்டி, முட்டியை அடிவானத்தின் மேல் வைப்பது போலப் பிடியுங்கள். ஒரு முட்டி சுமார் 10°.'],
      ['Look for a star of medium brightness just above your fist.', 'முட்டிக்குச் சற்று மேலே நடுத்தர ஒளியுள்ள ஒரு விண்மீனைத் தேடுங்கள்.'],
      ['Look again two hours later.', 'இரண்டு மணி நேரம் கழித்து மீண்டும் பாருங்கள்.'],
    ],
    find: ['The Pole Star has hardly moved. Its height, about 11°, is the latitude of Thanjavur.', 'துருவ விண்மீன் நகரவே இல்லை என்று தோன்றும். அதன் உயரமான சுமார் 11°, தஞ்சாவூரின் அட்சரேகை.'],
    safety: ['Go out with an adult.', 'பெரியவர் ஒருவருடன் வெளியே செல்லுங்கள்.'],
  },
  {
    topic: 'light',
    title: ['Split lamplight with an old CD', 'பழைய சி.டி.யால் விளக்கொளியைப் பிரியுங்கள்'],
    time: ['10 minutes after dark', 'இருட்டிய பின் 10 நிமிடம்'],
    need: ['An old CD or DVD and two kinds of lamp', 'பழைய சி.டி. அல்லது டி.வி.டி., இரு வகை விளக்குகள்'],
    steps: [
      ['Switch on one lamp in a dark room.', 'இருண்ட அறையில் ஒரு விளக்கை மட்டும் போடுங்கள்.'],
      ['Hold the shiny side of the CD under it and tilt it slowly until you see colours.', 'சி.டி.யின் பளபளப்பான பக்கத்தை அதன் கீழே பிடித்து, நிறங்கள் தெரியும் வரை மெதுவாகச் சாயுங்கள்.'],
      ['Try the other lamp. If you can, compare an LED with an old tube light.', 'அடுத்த விளக்கிலும் பாருங்கள். முடிந்தால் எல்.இ.டி. விளக்கையும் பழைய குழல் விளக்கையும் ஒப்பிடுங்கள்.'],
    ],
    find: ['White light is a mixture. An LED gives a smooth rainbow; an old tube light shows separate bands, like the barcodes of the elements.', 'வெள்ளொளி ஒரு கலவை. எல்.இ.டி. தொடர்ச்சியான வானவில்லைத் தரும்; பழைய குழல் விளக்கு தனித்தனிப் பட்டைகளைக் காட்டும், தனிமங்களின் பட்டைக்குறி போல.'],
    safety: ['Use lamps only, never the Sun.', 'விளக்குகளில் மட்டும் செய்யுங்கள்; சூரிய ஒளியில் ஒருபோதும் வேண்டாம்.'],
  },
  {
    topic: 'stars',
    title: ['Find a red star and a blue star', 'ஒரு சிவப்பு விண்மீன், ஒரு நீல விண்மீன்'],
    time: ['10 minutes, December to March evenings', 'டிசம்பர் முதல் மார்ச் வரை மாலையில் 10 நிமிடம்'],
    need: ['Only your eyes; binoculars help', 'கண்களே போதும்; இருகண்ணோக்கி இருந்தால் நல்லது'],
    steps: [
      ['Find Orion: three stars in a short straight line are the belt.', 'ஓரியனைக் கண்டுபிடியுங்கள்: குறுகிய நேர்கோட்டில் உள்ள மூன்று விண்மீன்களே அதன் இடுப்புப்பட்டை.'],
      ['Find the bright star on one side of the belt, Betelgeuse (Thiruvathirai).', 'பட்டையின் ஒரு பக்கத்தில் ஒளிரும் திருவாதிரையை (பெடல்ஜியூஸ்) பாருங்கள்.'],
      ['Now find the bright star on the opposite side, Rigel. Compare their colours.', 'எதிர்ப்பக்கத்தில் ஒளிரும் ரிகலைப் பாருங்கள். இரண்டின் நிறங்களையும் ஒப்பிடுங்கள்.'],
    ],
    find: ['Betelgeuse is orange-red and Rigel blue-white. Rigel’s surface is more than three times hotter.', 'திருவாதிரை ஆரஞ்சு கலந்த சிவப்பு; ரிகல் நீலம் கலந்த வெள்ளை. ரிகலின் மேற்பரப்பு மூன்று மடங்குக்கும் மேல் வெப்பமானது.'],
  },
  {
    topic: 'black-holes-exoplanets',
    title: ['Bend space with a bedsheet', 'போர்வையால் வெளியை வளையுங்கள்'],
    time: ['15 minutes, with friends', 'நண்பர்களுடன் 15 நிமிடம்'],
    need: ['A stretchy cloth, a heavy ball and a few marbles', 'நெகிழும் துணி, கனமான பந்து, சில கோலிக்குண்டுகள்'],
    steps: [
      ['Let friends hold the cloth tight on all sides.', 'நண்பர்கள் துணியை எல்லாப் பக்கமும் இறுக்கிப் பிடிக்கட்டும்.'],
      ['Roll a marble across. It goes straight.', 'ஒரு கோலியை உருட்டுங்கள். நேராகச் செல்லும்.'],
      ['Put the heavy ball in the middle and roll the marble again, a little to one side.', 'நடுவில் கனமான பந்தை வைத்து, சற்றுப் பக்கவாட்டில் மீண்டும் கோலியை உருட்டுங்கள்.'],
    ],
    find: ['The marble curves round the ball, as planets and even light curve near a heavy mass. The marble falls in because the cloth rubs it; a planet has nothing to slow it.', 'கோலி பந்தைச் சுற்றி வளைகிறது. கனமான பொருள் அருகே கோள்களும் ஒளியும்கூட இப்படியே வளைகின்றன. துணி உரசுவதால் கோலி உள்ளே விழுகிறது; கோளின் வேகத்தைக் குறைக்க அப்படி எதுவும் இல்லை.'],
  },
  {
    topic: 'galaxies',
    title: ['Make a spiral in a bowl', 'கிண்ணத்தில் ஒரு சுருள்'],
    time: ['5 minutes', '5 நிமிடம்'],
    need: ['A dark bowl of cool water, a spoon and a little milk', 'அடர்நிறக் கிண்ணத்தில் குளிர்ந்த நீர், கரண்டி, சிறிது பால்'],
    steps: [
      ['Stir the water in one direction, then take the spoon out.', 'நீரை ஒரே திசையில் கலக்கி, கரண்டியை எடுத்துவிடுங்கள்.'],
      ['Let a few drops of milk fall near the middle.', 'நடுவுக்கு அருகில் சில துளி பாலை விடுங்கள்.'],
      ['Watch from above, or film it with a phone.', 'மேலிருந்து பாருங்கள், அல்லது கைபேசியில் படம் எடுங்கள்.'],
    ],
    find: ['The milk is drawn into spiral arms because the inside turns round faster. The likeness has a limit: a galaxy’s arms do not mix away like milk; stars pass in and out of them.', 'உள்பகுதி வேகமாகச் சுற்றுவதால் பால் சுருள் கரங்களாக நீள்கிறது. ஆனால் இந்த ஒப்புமைக்கு எல்லை உண்டு: விண்மீன் திரளின் கரங்கள் பால் போலக் கரைவதில்லை; விண்மீன்கள் அவற்றுக்குள் வந்து வெளியேறுகின்றன.'],
  },
  {
    topic: 'cosmology',
    title: ['Blow up a universe', 'ஒரு பிரபஞ்சத்தை ஊதுங்கள்'],
    time: ['15 minutes', '15 நிமிடம்'],
    need: ['A balloon, small stickers, thread and a ruler', 'பலூன், சிறிய ஸ்டிக்கர்கள், நூல், அளவுகோல்'],
    steps: [
      ['Blow the balloon up a little and stick on five or six stickers. They are galaxies.', 'பலூனைச் சிறிது ஊதி, ஐந்தாறு ஸ்டிக்கர்களை ஒட்டுங்கள். அவை விண்மீன் திரள்கள்.'],
      ['Choose one as home. Measure the distance to the others with the thread and ruler.', 'ஒன்றை வீடாகக் கொள்ளுங்கள். மற்றவற்றின் தூரத்தை நூலாலும் அளவுகோலாலும் அளவிடுங்கள்.'],
      ['Blow it up to about twice the size and measure again.', 'சுமார் இரு மடங்காக ஊதி மீண்டும் அளவிடுங்கள்.'],
    ],
    find: ['Every galaxy moved away, and the far ones moved most. It is the same from any sticker, so none of them is the centre.', 'எல்லாத் திரள்களும் விலகின; தொலைவில் உள்ளவை அதிகம் விலகின. எந்த ஸ்டிக்கரிலிருந்து பார்த்தாலும் இதேதான்; எனவே எதுவும் மையம் இல்லை.'],
    safety: ['Keep balloons away from small children.', 'பலூன்களைச் சிறு குழந்தைகளிடமிருந்து விலக்கி வையுங்கள்.'],
  },
  {
    topic: 'scale',
    title: ['Seven jumps to the whole Earth', 'ஏழு தாவலில் முழு பூமி'],
    time: ['20 minutes', '20 நிமிடம்'],
    need: ['Paper, a pencil and a map', 'தாள், பென்சில், ஒரு வரைபடம்'],
    steps: [
      ['Write 1 metre and something that size: your desk.', '1 மீட்டர் என்று எழுதி, அந்த அளவுள்ள ஒன்றை எழுதுங்கள்: உங்கள் மேசை.'],
      ['Multiply by 10 and find something that size: 10 metres, your house.', '10-ஆல் பெருக்கி, அந்த அளவுள்ள ஒன்றைத் தேடுங்கள்: 10 மீட்டர், உங்கள் வீடு.'],
      ['Go on: 100 m, 1 km, 10 km, 100 km, 1,000 km, 10,000 km. Use the map for the big ones.', 'தொடருங்கள்: 100 மீ, 1 கி.மீ, 10 கி.மீ, 100 கி.மீ, 1,000 கி.மீ, 10,000 கி.மீ. பெரியவற்றுக்கு வரைபடத்தைப் பயன்படுத்துங்கள்.'],
    ],
    find: ['Only seven jumps of ten take you from a desk to nearly the width of Earth.', 'பத்துப் பத்தாக ஏழே தாவலில், மேசையிலிருந்து ஏறக்குறைய பூமியின் அகலத்தை அடைந்துவிட்டீர்கள்.'],
  },
  {
    topic: 'exploration',
    title: ['Launch a balloon rocket', 'பலூன் ராக்கெட் ஏவுங்கள்'],
    time: ['20 minutes', '20 நிமிடம்'],
    need: ['A long balloon, a straw, tape and 5 metres of string', 'நீளமான பலூன், உறிஞ்சுகுழல், ஒட்டுநாடா, 5 மீட்டர் நூல்'],
    steps: [
      ['Thread the string through the straw and tie it tight between two chairs.', 'நூலை உறிஞ்சுகுழல் வழியே நுழைத்து, இரு நாற்காலிகளுக்கு இடையே இறுக்கிக் கட்டுங்கள்.'],
      ['Blow up the balloon, hold its mouth shut and tape it under the straw.', 'பலூனை ஊதி, வாயை மூடிப் பிடித்தபடி உறிஞ்சுகுழலின் கீழே ஒட்டுங்கள்.'],
      ['Let go. Measure how far it flies.', 'விடுங்கள். எவ்வளவு தூரம் செல்கிறது என்று அளவிடுங்கள்.'],
      ['Try again with less air, then with a coin taped on.', 'குறைந்த காற்றுடனும், பிறகு ஒரு நாணயத்தை ஒட்டியும் மீண்டும் முயலுங்கள்.'],
    ],
    find: ['Air rushes back and the balloon is pushed forward, just like a rocket. More weight means a shorter flight.', 'காற்று பின்னே பாய்கிறது; பலூன் முன்னே தள்ளப்படுகிறது. ராக்கெட்டும் இப்படித்தான். எடை கூடினால் தூரம் குறையும்.'],
    safety: ['Keep faces away from the string.', 'நூலின் பாதையிலிருந்து முகத்தை விலக்கி வையுங்கள்.'],
  },
  {
    topic: 'tamil-astronomy',
    title: ['Find true noon with a stick', 'ஒரு குச்சியால் உண்மையான நண்பகல்'],
    time: ['One sunny day, 11:30 to 1:00', 'வெயில் நாளில் 11:30 முதல் 1:00 வரை'],
    need: ['A straight stick, level ground, chalk or pebbles and a watch', 'நேரான குச்சி, சமதளத் தரை, சுண்ணக்கட்டி அல்லது கூழாங்கற்கள், கடிகாரம்'],
    steps: [
      ['Stand the stick straight up in the ground.', 'குச்சியை நேராக நிற்கும்படி தரையில் நடுங்கள்.'],
      ['Mark the tip of its shadow every 10 minutes and write the time.', '10 நிமிடத்துக்கு ஒருமுறை நிழலின் நுனியைக் குறித்து, நேரத்தை எழுதுங்கள்.'],
      ['Find the mark nearest the stick.', 'குச்சிக்கு மிக அருகில் உள்ள குறியைக் கண்டுபிடியுங்கள்.'],
    ],
    find: ['The shortest shadow is true noon, and it lies along north and south. In Thanjavur it can come at any time from about 11:57 to 12:28. Around 18 April and 25 August the shadow almost disappears.', 'மிகக் குறுகிய நிழலே உண்மையான நண்பகல்; அது வடக்கு தெற்காக விழும். தஞ்சாவூரில் இது சுமார் 11:57 முதல் 12:28 வரை மாறும். ஏப்ரல் 18, ஆகஸ்ட் 25 அருகே நிழல் ஏறக்குறைய மறைந்துவிடும்.'],
    safety: ['Watch the shadow, never the Sun. Wear a cap and drink water.', 'நிழலை மட்டும் பாருங்கள்; சூரியனை அல்ல. தொப்பி அணிந்து, தண்ணீர் குடியுங்கள்.'],
  },
]

export const hasActivity = (topicId: string) => ACTIVITIES.some((a) => a.topic === topicId)
