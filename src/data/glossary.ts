export const glossary = {
  'light-year': {
    term: 'Light-year',
    definition:
      'The distance light travels in one year: about 9.46 trillion km. It measures distance, not time.',
  },
  au: {
    term: 'Astronomical Unit (AU)',
    definition: 'The average distance between Earth and the Sun: about 150 million km.',
  },
  'speed-of-light': {
    term: 'Speed of light (c)',
    definition: 'About 300,000 km per second in a vacuum. Nothing carrying information travels faster.',
  },
  star: {
    term: 'Star',
    definition: 'A huge ball of hot gas that makes its own light and heat by nuclear fusion in its core.',
  },
  planet: {
    term: 'Planet',
    definition:
      'A large, round body that orbits a star and has cleared other objects out of its orbital path.',
  },
  orbit: {
    term: 'Orbit',
    definition: 'The curved path an object follows around another because of gravity.',
  },
  galaxy: {
    term: 'Galaxy',
    definition: 'A huge system of stars, gas, dust and dark matter held together by gravity. Ours is the Milky Way.',
  },
  'nuclear-fusion': {
    term: 'Nuclear fusion',
    definition: 'Light atomic nuclei joining to form heavier ones, releasing energy. It powers the Sun.',
  },
  constellation: {
    term: 'Constellation',
    definition: 'A pattern of stars as seen from Earth, and the area of sky around it. There are 88 official constellations.',
  },
  wavelength: {
    term: 'Wavelength',
    definition: 'The distance from one wave crest to the next. For light it sets the colour: red light has a longer wavelength than blue.',
  },
  spectrum: {
    term: 'Spectrum',
    definition: 'Light spread out into its different wavelengths (colours), as a prism or rainbow does.',
  },
  redshift: {
    term: 'Redshift',
    definition: 'Light from an object moving away from us is stretched to longer, redder wavelengths.',
  },
  photon: {
    term: 'Photon',
    definition: 'A tiny packet of light energy. Higher-frequency light (like X-rays) has more energetic photons.',
  },
  'event-horizon': {
    term: 'Event horizon',
    definition: 'The boundary around a black hole from which nothing, not even light, can escape.',
  },
  'escape-velocity': {
    term: 'Escape velocity',
    definition: 'The speed needed to fly away from a body for good, without falling back. For Earth it is about 11.2 km/s.',
  },
  exoplanet: {
    term: 'Exoplanet',
    definition: 'A planet orbiting a star other than the Sun.',
  },
  'dark-matter': {
    term: 'Dark matter',
    definition: 'Invisible matter that we detect only by its gravity. There is about five times more of it than ordinary matter.',
  },
  'dark-energy': {
    term: 'Dark energy',
    definition: 'An unknown form of energy that makes the expansion of the Universe speed up.',
  },
  'big-bang': {
    term: 'Big Bang',
    definition: 'The hot, dense beginning of the Universe about 13.8 billion years ago, from which space has expanded ever since.',
  },
  gravity: {
    term: 'Gravity',
    definition: 'The pull that every mass has on every other mass. It holds you on Earth, the Moon in orbit and galaxies together.',
  },
  eclipse: {
    term: 'Eclipse',
    definition: 'When one body moves into the shadow of another. In a solar eclipse the Moon hides the Sun; in a lunar eclipse Earth’s shadow covers the Moon.',
  },
  satellite: {
    term: 'Satellite',
    definition: 'Any object that orbits a planet. The Moon is a natural satellite; the ISS and GPS satellites are artificial ones.',
  },
  supernova: {
    term: 'Supernova',
    definition: 'The explosion of a star, so bright it can outshine a whole galaxy for weeks. It spreads heavy elements into space.',
  },
  'white-dwarf': {
    term: 'White dwarf',
    definition: 'The hot, Earth-sized core left behind when a star like the Sun dies. A teaspoon of it would weigh several tonnes.',
  },
  'neutron-star': {
    term: 'Neutron star',
    definition: 'The collapsed core of a massive star after a supernova: more mass than the Sun squeezed into a ball about 20 km across.',
  },
  'main-sequence': {
    term: 'Main sequence',
    definition: 'The long, stable stage of a star’s life when it fuses hydrogen into helium in its core. The Sun is a main-sequence star.',
  },
  cmb: {
    term: 'Cosmic microwave background',
    definition: 'The faint afterglow of the Big Bang, released 380,000 years after it began. It fills the whole sky at 2.7 K.',
  },
  equinox: {
    term: 'Equinox',
    definition: 'One of the two days a year, around 20 March and 23 September, when the Sun is above the equator and day and night are about equal.',
  },
  solstice: {
    term: 'Solstice',
    definition: 'The two days, around 21 June and 21 December, when sunrise reaches its furthest point north or south and turns back.',
  },
  panchangam: {
    term: 'Panchangam',
    definition: 'The traditional almanac. It lists the positions of the Sun and Moon day by day, and so fixes months, festivals and eclipses.',
  },
  naazhigai: {
    term: 'Naazhigai',
    definition: 'An old Tamil unit of time: 24 minutes. Sixty of them make one day and night.',
  },
} as const

export type GlossaryId = keyof typeof glossary
