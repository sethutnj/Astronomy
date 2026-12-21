/**
 * End-of-topic quiz questions. `answer` is the index of the correct option.
 * Questions marked `advanced` are only asked in Advanced mode.
 */
export type Question = {
  q: string
  options: string[]
  answer: number
  explain: string
  advanced?: boolean
}

export const quizzes: Record<string, Question[]> = {
  'earth-moon-sun': [
    { q: 'Why do we have day and night?', options: ['The Sun goes around Earth', 'Earth spins on its axis', 'Clouds block the Sun', 'Earth moves closer to and farther from the Sun'], answer: 1, explain: 'Earth turns once a day, carrying us into sunlight and then into shadow.' },
    { q: 'What causes the seasons?', options: ['Earth’s distance from the Sun', 'The tilt of Earth’s axis', 'The Moon’s gravity', 'Sunspots'], answer: 1, explain: 'Earth is tilted 23.4°. The half leaning towards the Sun gets more direct sunlight and longer days. Earth is actually closest to the Sun in January!' },
    { q: 'About how long does the Moon take to go through all its phases?', options: ['1 day', '1 week', 'About a month (29.5 days)', '1 year'], answer: 2, explain: 'From new Moon to new Moon takes 29.5 days, which is where the word “month” comes from.' },
    { q: 'During a solar eclipse, what blocks the Sun?', options: ['Earth', 'The Moon', 'A cloud of dust', 'Venus'], answer: 1, explain: 'The Moon passes directly between the Sun and Earth and casts its shadow on us.' },
    { q: 'Why don’t we get an eclipse every month?', options: ['The Moon’s orbit is tilted about 5°', 'The Moon is too small', 'The Sun is too bright', 'We do, but nobody notices'], answer: 0, explain: 'The Moon usually passes a little above or below the Sun–Earth line. Eclipses only happen when it crosses that line at new or full Moon.' },
    { q: 'Why does the same side of the Moon always face Earth?', options: ['The Moon does not rotate', 'Its rotation period equals its orbital period (tidal locking)', 'Earth’s magnetic field holds it', 'It is a coincidence that will end soon'], answer: 1, explain: 'Earth’s tides slowed the Moon’s spin until one rotation took exactly one orbit: 27.3 days.', advanced: true },
    { q: 'At the June solstice, the noon Sun is overhead at…', options: ['The equator', 'The Tropic of Cancer (23.4° N)', 'The Tropic of Capricorn (23.4° S)', 'The North Pole'], answer: 1, explain: 'In June the Northern Hemisphere leans towards the Sun, so the Sun is directly overhead at 23.4° N, which passes through India.', advanced: true },
  ],
  'solar-system': [
    { q: 'Which is the largest planet?', options: ['Saturn', 'Earth', 'Jupiter', 'Neptune'], answer: 2, explain: 'Jupiter is 11 times wider than Earth and has more mass than all the other planets put together.' },
    { q: 'Which planet is closest to the Sun?', options: ['Venus', 'Mercury', 'Mars', 'Earth'], answer: 1, explain: 'Mercury orbits closest to the Sun, completing a year in just 88 days.' },
    { q: 'Which is the hottest planet?', options: ['Mercury', 'Venus', 'Mars', 'Jupiter'], answer: 1, explain: 'Venus, at about 465 °C. Its thick carbon dioxide atmosphere traps heat (a runaway greenhouse effect).' },
    { q: 'If you weigh 60 kg on Earth, on the Moon you would weigh about…', options: ['60 kg', '30 kg', '10 kg', '0 kg'], answer: 2, explain: 'The Moon’s gravity is about 1/6 of Earth’s, so you would feel like 10 kg. Your mass stays the same; only your weight changes.' },
    { q: 'Why do scale models of the Solar System rarely show true sizes AND distances together?', options: ['Scientists don’t know the distances', 'The planets would be tiny dots far apart', 'The planets are all the same size', 'It is against the rules'], answer: 1, explain: 'Space is mostly empty. If Earth were a peppercorn, the Sun would be a 20 cm ball about 24 m away.' },
    { q: 'Which planets are “gas giants” or “ice giants”?', options: ['Mercury, Venus, Earth, Mars', 'Jupiter, Saturn, Uranus, Neptune', 'Only Jupiter', 'Mars and Jupiter'], answer: 1, explain: 'The four outer planets are giants made mostly of gas and ices, with no solid surface to stand on.', advanced: true },
    { q: 'Why was Pluto reclassified as a dwarf planet in 2006?', options: ['It is made of ice', 'It has not cleared its orbit of other objects', 'It has no moons', 'It is too far away'], answer: 1, explain: 'A planet must orbit the Sun, be round, and have cleared its orbital neighbourhood. Pluto shares its zone with many Kuiper Belt objects.', advanced: true },
  ],
  orbits: [
    { q: 'What keeps the Moon in orbit around Earth?', options: ['Earth’s magnetism', 'Gravity', 'Air pressure', 'Nothing: it is stuck'], answer: 1, explain: 'Gravity constantly pulls the Moon towards Earth, while its sideways speed stops it from falling in.' },
    { q: 'In Newton’s cannonball idea, what happens if you fire the ball fast enough?', options: ['It goes straight up', 'It falls around Earth without ever landing', 'It stops in mid-air', 'It bounces'], answer: 1, explain: 'At about 7.9 km/s near the surface, the ground curves away as fast as the ball falls: it is in orbit.' },
    { q: 'Kepler’s first law says planets move in…', options: ['Perfect circles', 'Ellipses with the Sun at one focus', 'Straight lines', 'Squares'], answer: 1, explain: 'Orbits are ellipses (stretched circles). Most planet orbits are only slightly stretched.' },
    { q: 'When is a planet moving fastest in its orbit?', options: ['When closest to the Sun', 'When farthest from the Sun', 'Its speed never changes', 'Only in summer'], answer: 0, explain: 'Kepler’s second law: a planet sweeps equal areas in equal times, so it speeds up near the Sun.' },
    { q: 'Astronauts on the ISS float because…', options: ['There is no gravity in space', 'They are falling around Earth together with the station', 'The station has anti-gravity', 'They wear special suits'], answer: 1, explain: 'Gravity at the ISS is still about 90% of what we feel. Everything falls together, so it feels weightless.' },
    { q: 'Kepler’s third law relates a planet’s period T and orbit size a as…', options: ['T ∝ a', 'T² ∝ a³', 'T³ ∝ a²', 'T ∝ 1/a'], answer: 1, explain: 'T² ∝ a³. With T in years and a in AU, T² = a³ for anything orbiting the Sun.', advanced: true },
    { q: 'A planet orbits at 4 AU. How long is its year?', options: ['4 years', '8 years', '16 years', '64 years'], answer: 1, explain: 'T² = a³ = 64, so T = 8 years.', advanced: true },
  ],
  'night-sky': [
    { q: 'Why do stars seem to move across the sky during the night?', options: ['The stars are moving fast', 'Earth is rotating', 'The wind moves them', 'The Moon pulls them'], answer: 1, explain: 'As Earth spins, the whole sky appears to turn around us, once a day.' },
    { q: 'Which star stays almost fixed in the sky all night?', options: ['Sirius', 'Polaris, the Pole Star', 'The Sun', 'Betelgeuse'], answer: 1, explain: 'Polaris lies almost exactly above Earth’s North Pole, so the sky seems to turn around it.' },
    { q: 'What is a constellation?', options: ['A group of stars that are close together in space', 'A pattern of stars as seen from Earth', 'A type of galaxy', 'A planet with rings'], answer: 1, explain: 'Stars in a constellation can be at very different distances. They only line up from our point of view.' },
    { q: 'Orion’s Belt is made of how many bright stars?', options: ['2', '3', '5', '7'], answer: 1, explain: 'Three bright stars in a row: Alnitak, Alnilam and Mintaka.' },
    { q: 'From India, can you see the Southern Cross (Crux)?', options: ['Never', 'Yes, low in the southern sky at some times of year', 'Only from Delhi', 'Only during an eclipse'], answer: 1, explain: 'From southern and central India, Crux rises low above the southern horizon, best seen in April–May evenings.' },
    { q: 'How high above the horizon is Polaris, seen from latitude 13° N (Chennai)?', options: ['0°', 'About 13°', 'About 45°', '90°'], answer: 1, explain: 'The altitude of the celestial pole equals your latitude.', advanced: true },
    { q: 'Over 26,000 years, Earth’s axis slowly traces a circle. This is called…', options: ['Nutation', 'Precession', 'Parallax', 'Aberration'], answer: 1, explain: 'Precession: in about 12,000 years, Vega will be close to the pole instead of Polaris.', advanced: true },
  ],
  light: [
    { q: 'Which of these is NOT a kind of light (electromagnetic wave)?', options: ['Radio waves', 'X-rays', 'Sound waves', 'Infrared'], answer: 2, explain: 'Sound is a vibration of air or matter and cannot travel through empty space. All the others are light.' },
    { q: 'Which colour of visible light has the longest wavelength?', options: ['Blue', 'Green', 'Red', 'Violet'], answer: 2, explain: 'Red light has a wavelength of about 700 nm, violet about 400 nm.' },
    { q: 'How do astronomers know what a star is made of?', options: ['By sending probes', 'From the dark lines in its spectrum', 'By its shape', 'By its brightness'], answer: 1, explain: 'Each element absorbs its own set of colours, leaving a “barcode” of dark lines in the spectrum.' },
    { q: 'A galaxy’s light is shifted towards red. This means it is…', options: ['Moving towards us', 'Moving away from us', 'Very hot', 'Very old'], answer: 1, explain: 'Light from something moving away is stretched to longer, redder wavelengths: a redshift.' },
    { q: 'Why are bigger telescopes better?', options: ['They are closer to the stars', 'They collect more light and see finer detail', 'They make stars move slower', 'They are easier to carry'], answer: 1, explain: 'Light-gathering grows with the area of the mirror, so faint objects become visible, and detail improves too.' },
    { q: 'Why are X-ray telescopes put in space?', options: ['To get closer to the stars', 'Earth’s atmosphere absorbs X-rays', 'X-rays only exist in space', 'Rockets are cheap'], answer: 1, explain: 'Our atmosphere blocks X-rays, gamma rays and most ultraviolet and infrared light: good for us, bad for astronomers.', advanced: true },
    { q: 'A line normally at 656 nm is observed at 662.6 nm. Roughly how fast is the source receding?', options: ['300 km/s', '3,000 km/s', '30,000 km/s', '300,000 km/s'], answer: 1, explain: 'z = 6.6/656 ≈ 0.01, so v ≈ zc ≈ 3,000 km/s.', advanced: true },
  ],
  stars: [
    { q: 'What powers a star like the Sun?', options: ['Burning coal', 'Nuclear fusion of hydrogen into helium', 'Electricity', 'Volcanoes'], answer: 1, explain: 'In the core, at 15 million °C, hydrogen nuclei fuse into helium, releasing enormous energy.' },
    { q: 'Which colour of star is hottest?', options: ['Red', 'Yellow', 'Orange', 'Blue-white'], answer: 3, explain: 'Blue-white stars can be over 30,000 K. Red stars are the coolest, around 3,000 K.' },
    { q: 'What will happen to the Sun at the end of its life?', options: ['It will explode as a supernova', 'It will swell into a red giant, then become a white dwarf', 'It will turn into a black hole', 'Nothing: it lasts forever'], answer: 1, explain: 'The Sun is not massive enough to explode. In about 5 billion years it will become a red giant, then a white dwarf.' },
    { q: 'Which stars live the shortest lives?', options: ['The smallest stars', 'The most massive stars', 'Yellow stars like the Sun', 'All stars live equally long'], answer: 1, explain: 'Massive stars burn their fuel furiously and can die in just a few million years.' },
    { q: 'Where did the iron in your blood originally come from?', options: ['Earth’s core', 'Inside stars that exploded long ago', 'The Big Bang', 'Meteorites from Mars'], answer: 1, explain: 'Elements like carbon, oxygen and iron were made in stars and spread by supernovae. We are made of star stuff!' },
    { q: 'On the HR diagram, where is the Sun for most of its life?', options: ['Giant branch', 'Main sequence', 'White dwarf region', 'Supergiant region'], answer: 1, explain: 'Stars spend about 90% of their lives on the main sequence, fusing hydrogen in their cores.', advanced: true },
    { q: 'A star’s spectrum peaks at 290 nm. Using Wien’s law (λT ≈ 2.9 × 10⁶ nm·K), its temperature is about…', options: ['1,000 K', '5,800 K', '10,000 K', '29,000 K'], answer: 2, explain: 'T ≈ 2.9 × 10⁶ / 290 = 10,000 K: a white, A-type star like Sirius or Vega.', advanced: true },
  ],
  'black-holes-exoplanets': [
    { q: 'What makes a black hole “black”?', options: ['It is painted black', 'Its gravity is so strong that not even light can escape', 'It is very cold', 'It is very far away'], answer: 1, explain: 'Inside the event horizon, escape would need a speed faster than light, which is impossible.' },
    { q: 'If the Sun were replaced by a black hole of the same mass, Earth would…', options: ['Be sucked in', 'Keep orbiting just the same (but get very cold)', 'Fly off into space', 'Be torn apart'], answer: 1, explain: 'Gravity at Earth’s distance depends only on the mass, which is unchanged. Black holes are not cosmic vacuum cleaners.' },
    { q: 'What is an exoplanet?', options: ['A planet that left the Solar System', 'A planet orbiting a star other than the Sun', 'A dead star', 'A large asteroid'], answer: 1, explain: 'Over 5,000 exoplanets have been confirmed since the first ones in the 1990s.' },
    { q: 'In the transit method, how do we detect a planet?', options: ['We see it shine', 'The star dims slightly when the planet passes in front', 'The star changes colour', 'We hear it'], answer: 1, explain: 'A Jupiter-sized planet dims a Sun-like star by about 1%; an Earth-sized planet by only 0.01%.' },
    { q: 'Gravitational lensing means…', options: ['Telescopes use gravity', 'Mass bends the path of light', 'Light makes things heavier', 'Black holes emit light'], answer: 1, explain: 'Einstein predicted that mass curves space, so light passing a massive object bends, like through a lens.' },
    { q: 'The Schwarzschild radius of a mass M is…', options: ['GM/c', '2GM/c²', 'GM²/c', 'c²/2GM'], answer: 1, explain: 'Rₛ = 2GM/c²: about 3 km for the Sun and 9 mm for Earth.', advanced: true },
    { q: 'A planet dims its star by 1%. Its radius compared with the star is about…', options: ['1/100', '1/10', '1/2', 'Equal'], answer: 1, explain: 'Depth = (Rₚ/R★)², so Rₚ/R★ = √0.01 = 0.1.', advanced: true },
  ],
  galaxies: [
    { q: 'What is the name of our galaxy?', options: ['Andromeda', 'The Milky Way', 'The Whirlpool', 'The Sombrero'], answer: 1, explain: 'The faint band of light across a dark sky is our own galaxy seen from inside.' },
    { q: 'What shape is the Milky Way?', options: ['A ball', 'A barred spiral disk', 'A ring', 'Irregular'], answer: 1, explain: 'It is a flat barred spiral about 100,000 light-years across.' },
    { q: 'Where is the Sun in the Milky Way?', options: ['At the very centre', 'About halfway out, in a spiral arm region', 'At the outer edge', 'Outside the galaxy'], answer: 1, explain: 'About 26,000 light-years from the centre, roughly halfway to the edge.' },
    { q: 'When two galaxies collide, what happens to most of the stars?', options: ['They smash into each other', 'They almost never hit each other', 'They all explode', 'They turn into black holes'], answer: 1, explain: 'Stars are tiny compared with the gaps between them. Gravity reshapes the galaxies, but stars rarely collide.' },
    { q: 'Which galaxy type contains mostly old, red stars and little gas?', options: ['Spiral', 'Elliptical', 'Irregular', 'Barred spiral'], answer: 1, explain: 'Ellipticals have used up most of their gas, so few new stars form.' },
    { q: 'What sits at the centre of the Milky Way?', options: ['Nothing', 'A supermassive black hole of about 4 million Suns', 'A giant star', 'A white dwarf'], answer: 1, explain: 'Sagittarius A*, weighed by tracking stars orbiting it, and imaged in 2022 by the Event Horizon Telescope.', advanced: true },
    { q: 'How long does the Sun take to orbit the galactic centre once?', options: ['1 year', '25,000 years', 'About 230 million years', '13.8 billion years'], answer: 2, explain: 'About 230 million years, travelling at roughly 230 km/s.', advanced: true },
  ],
  cosmology: [
    { q: 'How old is the Universe?', options: ['4.6 billion years', '13.8 billion years', '100 million years', 'It has always existed'], answer: 1, explain: '13.8 billion years. Earth and the Sun formed much later, 4.6 billion years ago.' },
    { q: 'The Big Bang was…', options: ['An explosion at one point in space', 'Space itself starting to expand from a hot, dense state', 'Two stars colliding', 'The birth of the Sun'], answer: 1, explain: 'It happened everywhere at once: space itself began expanding, and it still is.' },
    { q: 'Hubble’s law says that more distant galaxies…', options: ['Move towards us faster', 'Move away from us faster', 'Do not move', 'Are bigger'], answer: 1, explain: 'Speed away ∝ distance. Twice as far away means twice as fast.' },
    { q: 'About what fraction of the Universe is ordinary matter (atoms)?', options: ['5%', '27%', '68%', '100%'], answer: 0, explain: 'Only about 5%. Dark matter is about 27% and dark energy about 68%.' },
    { q: 'What is the evidence for dark matter from galaxies?', options: ['We can see it glowing', 'Outer stars orbit too fast for the visible mass', 'It blocks starlight', 'It makes galaxies blue'], answer: 1, explain: 'Rotation curves stay flat far out, so there must be extra unseen mass providing gravity.' },
    { q: 'What is the cosmic microwave background?', options: ['Radiation from microwave ovens', 'Light released when the Universe became transparent, 380,000 years after the Big Bang', 'Light from the first stars', 'Radio signals from aliens'], answer: 1, explain: 'It was emitted at about 3,000 K and has been stretched by expansion to 2.7 K today.', advanced: true },
    { q: 'With H₀ = 70 km/s/Mpc, a galaxy 100 Mpc away recedes at about…', options: ['70 km/s', '700 km/s', '7,000 km/s', '70,000 km/s'], answer: 2, explain: 'v = H₀d = 70 × 100 = 7,000 km/s.', advanced: true },
  ],
  scale: [
    { q: 'What does a light-year measure?', options: ['Time', 'Distance', 'Brightness', 'Speed'], answer: 1, explain: 'It is the distance light travels in a year: about 9.5 trillion km.' },
    { q: 'How long does sunlight take to reach Earth?', options: ['1 second', 'About 8 minutes', '1 day', '1 year'], answer: 1, explain: 'About 8 minutes 20 seconds. You always see the Sun as it was 8 minutes ago.' },
    { q: 'What is the nearest star to the Sun?', options: ['Sirius', 'Proxima Centauri', 'Polaris', 'Betelgeuse'], answer: 1, explain: 'Proxima Centauri, 4.2 light-years away.' },
    { q: 'Which is biggest?', options: ['The Solar System', 'The Milky Way', 'The Local Group', 'The Sun'], answer: 2, explain: 'Sun < Solar System < Milky Way < Local Group (the Milky Way, Andromeda and ~80 smaller galaxies).' },
    { q: 'Each step of a “powers of ten” zoom makes the view…', options: ['2 times bigger', '10 times bigger', '100 times bigger', '1,000 times bigger'], answer: 1, explain: 'Each power of ten is a factor of 10. Just 27 steps take you from a person to the whole observable Universe.' },
    { q: 'The observable Universe is about 93 billion light-years across, although it is only 13.8 billion years old, because…', options: ['Light travels faster far away', 'Space expanded while the light was travelling', 'Our measurements are wrong', 'Galaxies move faster than light through space'], answer: 1, explain: 'The sources of the oldest light have been carried away by expansion to about 46 billion light-years.', advanced: true },
    { q: 'About how many Earths would fit across the Sun?', options: ['10', '109', '1,000', '1 million'], answer: 1, explain: '109 Earths across. By volume, about 1.3 million Earths would fit inside.', advanced: true },
  ],
  exploration: [
    { q: 'What was the first artificial satellite?', options: ['Apollo 11', 'Sputnik 1', 'Hubble', 'Aryabhata'], answer: 1, explain: 'Sputnik 1, launched by the USSR on 4 October 1957.' },
    { q: 'Who was the first human in space?', options: ['Neil Armstrong', 'Yuri Gagarin', 'Rakesh Sharma', 'Kalpana Chawla'], answer: 1, explain: 'Yuri Gagarin, on 12 April 1961, aboard Vostok 1.' },
    { q: 'In 2023, Chandrayaan-3 made India the first country to land…', options: ['On Mars', 'Near the Moon’s south pole', 'On the Sun', 'On an asteroid'], answer: 1, explain: 'The Vikram lander touched down near the lunar south pole on 23 August 2023.' },
    { q: 'Why do rockets use stages?', options: ['To look impressive', 'Dropping empty tanks means not carrying dead weight', 'Each stage carries a different astronaut', 'To go slower'], answer: 1, explain: 'Once a stage’s fuel is used, its heavy tanks and engines are discarded, so the remaining rocket accelerates much more easily.' },
    { q: 'About how long does the ISS take to orbit Earth once?', options: ['24 hours', '90 minutes', '1 week', '1 month'], answer: 1, explain: 'About 92 minutes, so astronauts see around 16 sunrises every day.' },
    { q: 'Tsiolkovsky’s rocket equation is…', options: ['Δv = vₑ · m₀/m_f', 'Δv = vₑ ln(m₀/m_f)', 'F = ma', 'Δv = √(2GM/r)'], answer: 1, explain: 'Δv = vₑ ln(m₀/m_f). The logarithm is why reaching orbit needs so much fuel.', advanced: true },
    { q: 'A geostationary satellite orbits once every…', options: ['90 minutes', '12 hours', 'About 24 hours (one sidereal day)', '1 month'], answer: 2, explain: 'At 35,786 km altitude, its period matches Earth’s rotation, so it stays above one spot on the equator.', advanced: true },
  ],
  'tamil-astronomy': [
    { q: 'What do we have as the earliest direct evidence of Tamil astronomy?', options: ['A telescope from Keeladi', 'Sangam poems that name stars and planets', 'A star map from 2000 BCE', 'Photographs from Kodaikanal'], answer: 1, explain: 'People lived here long before, but the Sangam poems are the first Tamil sky records we can read.' },
    { q: 'In Purananuru 229, what most likely “fell from the sky”?', options: ['The Moon', 'A comet', 'A fireball: a very bright meteor', 'A satellite'], answer: 2, explain: 'It crossed the sky and was gone. A comet would have stayed for weeks.' },
    { q: 'On a “no-shadow day” in Thanjavur, where is the noon Sun?', options: ['On the horizon', 'Straight overhead', 'Behind the Moon', 'Due east'], answer: 1, explain: 'It happens twice a year, in April and August, everywhere in Tamil Nadu on slightly different dates.' },
    { q: 'Why does Tamil New Year slowly drift away from the equinox?', options: ['Calendars were printed wrongly', 'Earth’s axis slowly wobbles', 'The Moon is moving away', 'The Sun is slowing down'], answer: 1, explain: 'Chittirai 1 follows the stars, the equinox follows Earth’s tilt, and the wobble moves one against the other.' },
    { q: 'Which place in Tamil Nadu has studied the Sun since 1899?', options: ['Kodaikanal', 'Kavalur', 'Kolli Hills', 'Kulasekarapattinam'], answer: 0, explain: 'The Evershed effect, gas streaming outwards in sunspots, was discovered there in 1909.' },
    { q: 'Why does the vakya table for the Moon hold 248 sentences?', options: ['There are 248 stars in the zodiac', 'Nine of the Moon’s fast–slow cycles take about 248 days', 'A Tamil year has 248 days', '248 was a lucky number'], answer: 1, explain: '9 × 27.55 days ≈ 248 days, after which the Moon’s daily steps repeat.', advanced: true },
    { q: 'At the equinox a stick 720 units tall casts a noon shadow of 144. What is the latitude?', options: ['tan⁻¹(144 ÷ 720) ≈ 11.3°', 'sin⁻¹(144 ÷ 720) ≈ 11.5°', '144 ÷ 720 = 0.2°', '720 ÷ 144 = 5°'], answer: 0, explain: 'Shadow ÷ stick = tan(latitude) on the equinox. These are the figures Le Gentil recorded for Thiruvarur.', advanced: true },
  ],
}
