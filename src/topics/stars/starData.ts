/** Approximate values; published figures vary, especially for luminous giants. L in Suns. */
export type NamedStar = { name: string; temp: number; lum: number; group: 'Main sequence' | 'Giant' | 'Supergiant' | 'White dwarf'; note: string }

export const NAMED_STARS: NamedStar[] = [
  { name: 'Sun', temp: 5772, lum: 1, group: 'Main sequence', note: 'Our own star: an ordinary, middle-aged yellow dwarf.' },
  { name: 'Proxima Centauri', temp: 3042, lum: 0.0017, group: 'Main sequence', note: 'The nearest star to the Sun, a red dwarf 4.2 light-years away.' },
  { name: "Barnard's Star", temp: 3134, lum: 0.0035, group: 'Main sequence', note: 'A nearby red dwarf that moves across our sky faster than any other star.' },
  { name: 'Alpha Centauri A', temp: 5790, lum: 1.52, group: 'Main sequence', note: 'Almost a twin of the Sun, part of the nearest star system.' },
  { name: 'Procyon A', temp: 6530, lum: 6.9, group: 'Main sequence', note: 'A bright yellow-white star in Canis Minor.' },
  { name: 'Altair', temp: 7700, lum: 10.6, group: 'Main sequence', note: 'Spins so fast it is squashed: a day lasts about 9 hours.' },
  { name: 'Vega', temp: 9600, lum: 40, group: 'Main sequence', note: 'Once the North Star (12,000 years ago) and will be again.' },
  { name: 'Sirius A', temp: 9940, lum: 25.4, group: 'Main sequence', note: 'The brightest star in the night sky.' },
  { name: 'Regulus', temp: 12460, lum: 288, group: 'Main sequence', note: 'The heart of Leo, a hot blue-white star.' },
  { name: 'Spica', temp: 22400, lum: 20500, group: 'Main sequence', note: 'A hot blue star in Virgo, actually a close pair of stars.' },
  { name: 'Arcturus', temp: 4290, lum: 170, group: 'Giant', note: 'An orange giant, the brightest star in the northern sky.' },
  { name: 'Aldebaran', temp: 3910, lum: 439, group: 'Giant', note: 'The red eye of Taurus the bull.' },
  { name: 'Pollux', temp: 4586, lum: 43, group: 'Giant', note: 'An orange giant in Gemini with a known planet.' },
  { name: 'Capella', temp: 4970, lum: 78, group: 'Giant', note: 'A pair of yellow giants in Auriga.' },
  { name: 'Betelgeuse', temp: 3600, lum: 100000, group: 'Supergiant', note: 'A red supergiant in Orion. It will explode as a supernova, maybe within 100,000 years.' },
  { name: 'Antares', temp: 3570, lum: 75900, group: 'Supergiant', note: 'The red heart of Scorpius, hundreds of times wider than the Sun.' },
  { name: 'Rigel', temp: 12100, lum: 120000, group: 'Supergiant', note: 'A blue supergiant, the brightest star in Orion.' },
  { name: 'Deneb', temp: 8500, lum: 196000, group: 'Supergiant', note: 'One of the most luminous stars visible to the naked eye.' },
  { name: 'Canopus', temp: 7400, lum: 10700, group: 'Supergiant', note: 'The second-brightest star in the night sky.' },
  { name: 'Sirius B', temp: 25000, lum: 0.056, group: 'White dwarf', note: 'The tiny white-dwarf companion of Sirius: Earth-sized but as massive as the Sun.' },
  { name: 'Procyon B', temp: 7740, lum: 0.00049, group: 'White dwarf', note: 'A faint white dwarf orbiting Procyon A.' },
  { name: '40 Eridani B', temp: 16500, lum: 0.013, group: 'White dwarf', note: 'One of the easiest white dwarfs to see with a small telescope.' },
]
