/** Approximate J2000 positions. ra in hours, dec in degrees, mag = apparent magnitude (smaller = brighter). */
export type CatStar = { name: string; ra: number; dec: number; mag: number; dist?: number }

export type Constellation = {
  id: string
  name: string
  meaning: string
  stars: CatStar[]
  /** Pairs of star names to join */
  lines: [string, string][]
  bestSeen: string
  find: string
  story: string
}

const hm = (h: number, m: number) => h + m / 60

export const POLARIS: CatStar = { name: 'Polaris', ra: hm(2, 31.8), dec: 89.26, mag: 2.0 }

export const CONSTELLATIONS: Constellation[] = [
  {
    id: 'orion', name: 'Orion', meaning: 'The Hunter',
    stars: [
      { name: 'Betelgeuse', ra: hm(5, 55.2), dec: 7.41, mag: 0.5, dist: 550 },
      { name: 'Rigel', ra: hm(5, 14.5), dec: -8.2, mag: 0.1, dist: 860 },
      { name: 'Bellatrix', ra: hm(5, 25.1), dec: 6.35, mag: 1.6, dist: 250 },
      { name: 'Saiph', ra: hm(5, 47.8), dec: -9.67, mag: 2.1, dist: 650 },
      { name: 'Alnitak', ra: hm(5, 40.8), dec: -1.94, mag: 1.8, dist: 1200 },
      { name: 'Alnilam', ra: hm(5, 36.2), dec: -1.2, mag: 1.7, dist: 2000 },
      { name: 'Mintaka', ra: hm(5, 32.0), dec: -0.3, mag: 2.2, dist: 1200 },
      { name: 'Meissa', ra: hm(5, 35.1), dec: 9.93, mag: 3.4, dist: 1100 },
    ],
    lines: [['Meissa', 'Betelgeuse'], ['Meissa', 'Bellatrix'], ['Betelgeuse', 'Alnitak'], ['Bellatrix', 'Mintaka'], ['Mintaka', 'Alnilam'], ['Alnilam', 'Alnitak'], ['Alnitak', 'Saiph'], ['Mintaka', 'Rigel']],
    bestSeen: 'December to March evenings; visible from both hemispheres',
    find: 'Look for three bright stars in a short straight line: Orion’s Belt.',
    story: 'A great hunter in Greek myth. Betelgeuse marks his shoulder and Rigel his foot. Below the belt hangs his sword, containing the Orion Nebula, a nursery of new stars.',
  },
  {
    id: 'ursa-major', name: 'The Big Dipper (Ursa Major)', meaning: 'The Great Bear / Saptarishi',
    stars: [
      { name: 'Dubhe', ra: hm(11, 3.7), dec: 61.75, mag: 1.8, dist: 123 },
      { name: 'Merak', ra: hm(11, 1.8), dec: 56.38, mag: 2.4, dist: 79 },
      { name: 'Phecda', ra: hm(11, 53.8), dec: 53.69, mag: 2.4, dist: 83 },
      { name: 'Megrez', ra: hm(12, 15.4), dec: 57.03, mag: 3.3, dist: 80 },
      { name: 'Alioth', ra: hm(12, 54.0), dec: 55.96, mag: 1.8, dist: 83 },
      { name: 'Mizar', ra: hm(13, 23.9), dec: 54.93, mag: 2.2, dist: 83 },
      { name: 'Alkaid', ra: hm(13, 47.5), dec: 49.31, mag: 1.9, dist: 104 },
    ],
    lines: [['Dubhe', 'Merak'], ['Merak', 'Phecda'], ['Phecda', 'Megrez'], ['Megrez', 'Dubhe'], ['Megrez', 'Alioth'], ['Alioth', 'Mizar'], ['Mizar', 'Alkaid']],
    bestSeen: 'All year from mid-northern latitudes; best in spring',
    find: 'Seven bright stars shaped like a ladle (or a plough). In India it is the Saptarishi, the Seven Sages.',
    story: 'Follow the two “pointer” stars, Merak to Dubhe, about five times their gap and you reach Polaris, the North Star.',
  },
  {
    id: 'cassiopeia', name: 'Cassiopeia', meaning: 'The Queen',
    stars: [
      { name: 'Caph', ra: hm(0, 9.2), dec: 59.15, mag: 2.3 },
      { name: 'Schedar', ra: hm(0, 40.5), dec: 56.54, mag: 2.2 },
      { name: 'Navi', ra: hm(0, 56.7), dec: 60.72, mag: 2.4 },
      { name: 'Ruchbah', ra: hm(1, 25.8), dec: 60.24, mag: 2.7 },
      { name: 'Segin', ra: hm(1, 54.4), dec: 63.67, mag: 3.4 },
    ],
    lines: [['Caph', 'Schedar'], ['Schedar', 'Navi'], ['Navi', 'Ruchbah'], ['Ruchbah', 'Segin']],
    bestSeen: 'All year from northern latitudes; best in autumn',
    find: 'A bright “W” (or “M”) on the opposite side of Polaris from the Big Dipper.',
    story: 'A vain queen from Greek myth, placed in the sky on her throne. She circles the pole, spending half the year upside down.',
  },
  {
    id: 'scorpius', name: 'Scorpius', meaning: 'The Scorpion',
    stars: [
      { name: 'Graffias', ra: hm(16, 5.4), dec: -19.81, mag: 2.6 },
      { name: 'Dschubba', ra: hm(16, 0.3), dec: -22.62, mag: 2.3 },
      { name: 'Fang', ra: hm(15, 58.9), dec: -26.11, mag: 2.9 },
      { name: 'Alniyat', ra: hm(16, 21.2), dec: -25.59, mag: 2.9 },
      { name: 'Antares', ra: hm(16, 29.4), dec: -26.43, mag: 1.0 },
      { name: 'Paikauhale', ra: hm(16, 35.9), dec: -28.22, mag: 2.8 },
      { name: 'Larawag', ra: hm(16, 50.2), dec: -34.29, mag: 2.3 },
      { name: 'Xamidimura', ra: hm(16, 51.9), dec: -38.05, mag: 3.0 },
      { name: 'Zeta', ra: hm(16, 54.6), dec: -42.36, mag: 3.6 },
      { name: 'Eta', ra: hm(17, 12.2), dec: -43.24, mag: 3.3 },
      { name: 'Sargas', ra: hm(17, 37.3), dec: -43.0, mag: 1.9 },
      { name: 'Iota', ra: hm(17, 47.6), dec: -40.13, mag: 3.0 },
      { name: 'Girtab', ra: hm(17, 42.5), dec: -39.03, mag: 2.4 },
      { name: 'Shaula', ra: hm(17, 33.6), dec: -37.1, mag: 1.6 },
      { name: 'Lesath', ra: hm(17, 30.8), dec: -37.3, mag: 2.7 },
    ],
    lines: [['Graffias', 'Dschubba'], ['Dschubba', 'Fang'], ['Dschubba', 'Alniyat'], ['Alniyat', 'Antares'], ['Antares', 'Paikauhale'], ['Paikauhale', 'Larawag'], ['Larawag', 'Xamidimura'], ['Xamidimura', 'Zeta'], ['Zeta', 'Eta'], ['Eta', 'Sargas'], ['Sargas', 'Iota'], ['Iota', 'Girtab'], ['Girtab', 'Shaula'], ['Shaula', 'Lesath']],
    bestSeen: 'June to August evenings; high in the sky from the tropics and south',
    find: 'A long curved hook of stars with red Antares, the scorpion’s heart, near the top.',
    story: 'In Greek myth the scorpion that defeated Orion. They were placed on opposite sides of the sky, so one sets as the other rises.',
  },
  {
    id: 'crux', name: 'Crux', meaning: 'The Southern Cross',
    stars: [
      { name: 'Acrux', ra: hm(12, 26.6), dec: -63.1, mag: 0.8 },
      { name: 'Mimosa', ra: hm(12, 47.7), dec: -59.69, mag: 1.3 },
      { name: 'Gacrux', ra: hm(12, 31.2), dec: -57.11, mag: 1.6 },
      { name: 'Imai', ra: hm(12, 15.1), dec: -58.75, mag: 2.8 },
    ],
    lines: [['Acrux', 'Gacrux'], ['Mimosa', 'Imai']],
    bestSeen: 'April to June; visible from the southern hemisphere and low in the south from about 20°N',
    find: 'A small, bright kite-shaped cross. Its long arm points towards the south celestial pole.',
    story: 'The smallest of the 88 constellations, but one of the most famous. It appears on the flags of Australia, New Zealand, Brazil and others.',
  },
  {
    id: 'leo', name: 'Leo', meaning: 'The Lion',
    stars: [
      { name: 'Regulus', ra: hm(10, 8.4), dec: 11.97, mag: 1.4 },
      { name: 'Eta Leonis', ra: hm(10, 7.3), dec: 16.76, mag: 3.5 },
      { name: 'Algieba', ra: hm(10, 20.0), dec: 19.84, mag: 2.1 },
      { name: 'Adhafera', ra: hm(10, 16.7), dec: 23.42, mag: 3.4 },
      { name: 'Rasalas', ra: hm(9, 52.8), dec: 26.01, mag: 3.9 },
      { name: 'Ras Elased', ra: hm(9, 45.9), dec: 23.77, mag: 3.0 },
      { name: 'Zosma', ra: hm(11, 14.1), dec: 20.52, mag: 2.6 },
      { name: 'Chertan', ra: hm(11, 14.2), dec: 15.43, mag: 3.3 },
      { name: 'Denebola', ra: hm(11, 49.1), dec: 14.57, mag: 2.1 },
    ],
    lines: [['Regulus', 'Eta Leonis'], ['Eta Leonis', 'Algieba'], ['Algieba', 'Adhafera'], ['Adhafera', 'Rasalas'], ['Rasalas', 'Ras Elased'], ['Algieba', 'Zosma'], ['Zosma', 'Denebola'], ['Denebola', 'Chertan'], ['Chertan', 'Regulus'], ['Zosma', 'Chertan']],
    bestSeen: 'March to May evenings',
    find: 'A backwards question mark (the “Sickle”) forms the lion’s head, ending in bright Regulus.',
    story: 'The Nemean lion defeated by Hercules. One of the few constellations that really looks like its name. The Leonid meteor shower seems to come from here each November.',
  },
]

export const starsOf = (id: string) => CONSTELLATIONS.find((c) => c.id === id)!.stars
