import { bi } from '../../lib/bi'
import type { Bi } from '../tamil/lib'

/** Approximate values; published figures vary, especially for luminous giants. L in Suns. */
export type NamedStar = { name: Bi; temp: number; lum: number; group: Bi; note: Bi }

export const NAMED_STARS: NamedStar[] = [
  { name: bi('Sun', 'சூரியன்'), temp: 5772, lum: 1, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('Our own star: an ordinary, middle-aged yellow dwarf.', 'நம் சொந்த விண்மீன்: சாதாரணமான, நடுவயது மஞ்சள் குறுமீன்.') },
  { name: bi('Proxima Centauri', 'பிராக்சிமா'), temp: 3042, lum: 0.0017, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('The nearest star to the Sun, a red dwarf 4.2 light-years away.', 'சூரியனுக்கு மிக அருகிலுள்ள விண்மீன்; 4.2 ஒளியாண்டு தொலைவில் ஒரு செங்குறுமீன்.') },
  { name: bi("Barnard's Star", 'பர்னார்டு விண்மீன்'), temp: 3134, lum: 0.0035, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('A nearby red dwarf that moves across our sky faster than any other star.', 'அருகிலுள்ள செங்குறுமீன்; நம் வானில் மற்ற எந்த விண்மீனை விடவும் வேகமாக நகர்கிறது.') },
  { name: bi('Alpha Centauri A', 'ஆல்ஃபா சென்டாரி A'), temp: 5790, lum: 1.52, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('Almost a twin of the Sun, part of the nearest star system.', 'ஏறக்குறைய சூரியனின் இரட்டை; மிக அருகிலுள்ள விண்மீன் தொகுதியைச் சேர்ந்தது.') },
  { name: bi('Procyon A', 'புரோசியான் A'), temp: 6530, lum: 6.9, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('A bright yellow-white star in Canis Minor.', 'சிறுநாய்க் கூட்டத்தில் ஒளிரும் மஞ்சள்-வெள்ளை விண்மீன்.') },
  { name: bi('Altair', 'திருவோணம்'), temp: 7700, lum: 10.6, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('Spins so fast it is squashed: a day lasts about 9 hours.', 'மிக வேகமாகச் சுழல்வதால் தட்டையாகியுள்ளது: ஒரு சுழற்சி சுமார் 9 மணி.') },
  { name: bi('Vega', 'வேகா'), temp: 9600, lum: 40, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('Once the North Star (12,000 years ago) and will be again.', '12,000 ஆண்டுகளுக்கு முன் இதுவே வட துருவ விண்மீன்; மீண்டும் ஆகும்.') },
  { name: bi('Sirius A', 'சிரியஸ் A'), temp: 9940, lum: 25.4, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('The brightest star in the night sky.', 'இரவு வானின் மிகப் பிரகாசமான விண்மீன்.') },
  { name: bi('Regulus', 'மகம்'), temp: 12460, lum: 288, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('The heart of Leo, a hot blue-white star.', 'சிம்மத்தின் இதயம்; வெப்பமான நீல-வெள்ளை விண்மீன்.') },
  { name: bi('Spica', 'சித்திரை'), temp: 22400, lum: 20500, group: bi('Main sequence', 'முதன்மை வரிசை'), note: bi('A hot blue star in Virgo, actually a close pair of stars.', 'கன்னிக் கூட்டத்தில் வெப்பமான நீல விண்மீன்; உண்மையில் நெருங்கிய இரு விண்மீன்கள்.') },
  { name: bi('Arcturus', 'சுவாதி'), temp: 4290, lum: 170, group: bi('Giant', 'பெருமீன்'), note: bi('An orange giant, the brightest star in the northern sky.', 'ஆரஞ்சுப் பெருமீன்; வடக்கு வானின் மிகப் பிரகாசமான விண்மீன்.') },
  { name: bi('Aldebaran', 'ரோகிணி'), temp: 3910, lum: 439, group: bi('Giant', 'பெருமீன்'), note: bi('The red eye of Taurus the bull.', 'ரிஷபத்தின் சிவந்த கண்.') },
  { name: bi('Pollux', 'போலக்ஸ்'), temp: 4586, lum: 43, group: bi('Giant', 'பெருமீன்'), note: bi('An orange giant in Gemini with a known planet.', 'மிதுனத்தில் ஓர் ஆரஞ்சுப் பெருமீன்; அதற்கு அறியப்பட்ட கோள் உண்டு.') },
  { name: bi('Capella', 'கபெல்லா'), temp: 4970, lum: 78, group: bi('Giant', 'பெருமீன்'), note: bi('A pair of yellow giants in Auriga.', 'ஆரிகா கூட்டத்தில் இரு மஞ்சள் பெருமீன்கள்.') },
  { name: bi('Betelgeuse', 'திருவாதிரை'), temp: 3600, lum: 100000, group: bi('Supergiant', 'மீப்பெருமீன்'), note: bi('A red supergiant in Orion. It will explode as a supernova, maybe within 100,000 years.', 'ஓரியனில் ஒரு சிவப்பு மீப்பெருமீன். ஒருவேளை 1,00,000 ஆண்டுகளுக்குள் மீயொளிர் வெடிப்பாக வெடிக்கும்.') },
  { name: bi('Antares', 'கேட்டை'), temp: 3570, lum: 75900, group: bi('Supergiant', 'மீப்பெருமீன்'), note: bi('The red heart of Scorpius, hundreds of times wider than the Sun.', 'விருச்சிகத்தின் சிவந்த இதயம்; சூரியனை விட நூற்றுக்கணக்கான மடங்கு அகலம்.') },
  { name: bi('Rigel', 'ரிகல்'), temp: 12100, lum: 120000, group: bi('Supergiant', 'மீப்பெருமீன்'), note: bi('A blue supergiant, the brightest star in Orion.', 'நீல மீப்பெருமீன்; ஓரியனின் மிகப் பிரகாசமான விண்மீன்.') },
  { name: bi('Deneb', 'டெனெப்'), temp: 8500, lum: 196000, group: bi('Supergiant', 'மீப்பெருமீன்'), note: bi('One of the most luminous stars visible to the naked eye.', 'வெறும் கண்ணுக்குத் தெரியும் மிக அதிக ஒளிர்வுள்ள விண்மீன்களில் ஒன்று.') },
  { name: bi('Canopus', 'அகத்தியர்'), temp: 7400, lum: 10700, group: bi('Supergiant', 'மீப்பெருமீன்'), note: bi('The second-brightest star in the night sky.', 'இரவு வானின் இரண்டாவது பிரகாசமான விண்மீன்.') },
  { name: bi('Sirius B', 'சிரியஸ் B'), temp: 25000, lum: 0.056, group: bi('White dwarf', 'வெண்குறுமீன்'), note: bi('The tiny white-dwarf companion of Sirius: Earth-sized but as massive as the Sun.', 'சிரியஸின் சிறிய வெண்குறுமீன் துணை: பூமி அளவு, ஆனால் சூரியனின் நிறை.') },
  { name: bi('Procyon B', 'புரோசியான் B'), temp: 7740, lum: 0.00049, group: bi('White dwarf', 'வெண்குறுமீன்'), note: bi('A faint white dwarf orbiting Procyon A.', 'புரோசியான் A-ஐச் சுற்றும் மங்கலான வெண்குறுமீன்.') },
  { name: bi('40 Eridani B', '40 எரிடானி B'), temp: 16500, lum: 0.013, group: bi('White dwarf', 'வெண்குறுமீன்'), note: bi('One of the easiest white dwarfs to see with a small telescope.', 'சிறிய தொலைநோக்கியில் எளிதாகக் காணக்கூடிய வெண்குறுமீன்களில் ஒன்று.') },
]
