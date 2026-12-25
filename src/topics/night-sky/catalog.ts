import { bi } from '../../lib/bi'
import type { Bi } from '../tamil/lib'

/** Approximate J2000 positions. ra in hours, dec in degrees, mag = apparent magnitude (smaller = brighter). */
export type CatStar = { name: string; ra: number; dec: number; mag: number; dist?: number }

export type Constellation = {
  id: string
  name: Bi
  meaning: Bi
  stars: CatStar[]
  /** Pairs of star names to join */
  lines: [string, string][]
  bestSeen: Bi
  find: Bi
  story: Bi
}

const hm = (h: number, m: number) => h + m / 60

export const POLARIS: CatStar = { name: 'Polaris', ra: hm(2, 31.8), dec: 89.26, mag: 2.0 }

export const CONSTELLATIONS: Constellation[] = [
  {
    id: 'orion', name: bi('Orion', 'ஓரியன்'), meaning: bi('The Hunter', 'வேட்டைக்காரன்'),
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
    bestSeen: bi('December to March evenings; visible from both hemispheres', 'டிசம்பர் முதல் மார்ச் வரை மாலையில்; இரு அரைக்கோளங்களிலும் தெரியும்'),
    find: bi('Look for three bright stars in a short straight line: Orion’s Belt.', 'குறுகிய நேர்கோட்டில் மூன்று ஒளிரும் விண்மீன்களைத் தேடுங்கள்: அதுவே ஓரியனின் இடுப்புப்பட்டை.'),
    story: bi('A great hunter in Greek myth. Betelgeuse marks his shoulder and Rigel his foot. Below the belt hangs his sword, containing the Orion Nebula, a nursery of new stars.', 'கிரேக்கக் கதையில் ஒரு பெரும் வேட்டைக்காரன். திருவாதிரை அவன் தோள்; ரிகல் அவன் பாதம். பட்டையின் கீழே தொங்கும் வாளில் ஓரியன் நெபுலா உள்ளது: புதிய விண்மீன்கள் பிறக்கும் இடம்.'),
  },
  {
    id: 'ursa-major', name: bi('The Big Dipper (Ursa Major)', 'சப்தரிஷி மண்டலம்'), meaning: bi('The Great Bear / Saptarishi', 'பெருங்கரடி / ஏழு முனிவர்கள்'),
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
    bestSeen: bi('All year from mid-northern latitudes; best in spring', 'நடு வடக்கு அட்சரேகைகளில் ஆண்டு முழுவதும்; வசந்த காலத்தில் சிறப்பாக'),
    find: bi('Seven bright stars shaped like a ladle (or a plough). In India it is the Saptarishi, the Seven Sages.', 'அகப்பை (அல்லது கலப்பை) வடிவில் ஏழு ஒளிரும் விண்மீன்கள். இந்தியாவில் இது சப்தரிஷி, ஏழு முனிவர்கள்.'),
    story: bi('Follow the two “pointer” stars, Merak to Dubhe, about five times their gap and you reach Polaris, the North Star.', 'மெராக்கிலிருந்து துபே வழியே, அவற்றின் இடைவெளியைப் போல் ஐந்து மடங்கு சென்றால் துருவ விண்மீனை அடையலாம்.'),
  },
  {
    id: 'cassiopeia', name: bi('Cassiopeia', 'காசியோபியா'), meaning: bi('The Queen', 'அரசி'),
    stars: [
      { name: 'Caph', ra: hm(0, 9.2), dec: 59.15, mag: 2.3 },
      { name: 'Schedar', ra: hm(0, 40.5), dec: 56.54, mag: 2.2 },
      { name: 'Navi', ra: hm(0, 56.7), dec: 60.72, mag: 2.4 },
      { name: 'Ruchbah', ra: hm(1, 25.8), dec: 60.24, mag: 2.7 },
      { name: 'Segin', ra: hm(1, 54.4), dec: 63.67, mag: 3.4 },
    ],
    lines: [['Caph', 'Schedar'], ['Schedar', 'Navi'], ['Navi', 'Ruchbah'], ['Ruchbah', 'Segin']],
    bestSeen: bi('All year from northern latitudes; best in autumn', 'வடக்கு அட்சரேகைகளில் ஆண்டு முழுவதும்; இலையுதிர் காலத்தில் சிறப்பாக'),
    find: bi('A bright “W” (or “M”) on the opposite side of Polaris from the Big Dipper.', 'துருவ விண்மீனுக்கு மறுபக்கம், சப்தரிஷிக்கு எதிரே, ஒளிரும் “W” (அல்லது “M”) வடிவம்.'),
    story: bi('A vain queen from Greek myth, placed in the sky on her throne. She circles the pole, spending half the year upside down.', 'கிரேக்கக் கதையில் தற்பெருமை கொண்ட அரசி; அரியணையுடன் வானில் வைக்கப்பட்டாள். துருவத்தைச் சுற்றுவதால் பாதி ஆண்டு தலைகீழாகத் தெரிகிறாள்.'),
  },
  {
    id: 'scorpius', name: bi('Scorpius', 'விருச்சிகம்'), meaning: bi('The Scorpion', 'தேள்'),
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
    bestSeen: bi('June to August evenings; high in the sky from the tropics and south', 'ஜூன் முதல் ஆகஸ்ட் வரை மாலையில்; வெப்பமண்டலத்திலும் தெற்கிலும் வானில் உயரமாக'),
    find: bi('A long curved hook of stars with red Antares, the scorpion’s heart, near the top.', 'நீளமாக வளைந்த கொக்கி வடிவம்; மேற்பகுதியில் தேளின் இதயமான சிவந்த கேட்டை (அண்டாரஸ்).'),
    story: bi('In Greek myth the scorpion that defeated Orion. They were placed on opposite sides of the sky, so one sets as the other rises.', 'கிரேக்கக் கதையில் ஓரியனை வென்ற தேள். இரண்டும் வானின் எதிரெதிர்ப் பக்கங்களில் உள்ளன; ஒன்று உதிக்கும்போது மற்றது மறையும்.'),
  },
  {
    id: 'crux', name: bi('Crux', 'தெற்குச் சிலுவை'), meaning: bi('The Southern Cross', 'கிரக்ஸ் (Crux)'),
    stars: [
      { name: 'Acrux', ra: hm(12, 26.6), dec: -63.1, mag: 0.8 },
      { name: 'Mimosa', ra: hm(12, 47.7), dec: -59.69, mag: 1.3 },
      { name: 'Gacrux', ra: hm(12, 31.2), dec: -57.11, mag: 1.6 },
      { name: 'Imai', ra: hm(12, 15.1), dec: -58.75, mag: 2.8 },
    ],
    lines: [['Acrux', 'Gacrux'], ['Mimosa', 'Imai']],
    bestSeen: bi('April to June; visible from the southern hemisphere and low in the south from about 20°N', 'ஏப்ரல் முதல் ஜூன் வரை; தெற்கு அரைக்கோளத்திலும், சுமார் 20° வடக்கிலிருந்து தெற்கே தாழ்வாகவும் தெரியும்'),
    find: bi('A small, bright kite-shaped cross. Its long arm points towards the south celestial pole.', 'பட்டம் போன்ற சிறிய ஒளிரும் சிலுவை. அதன் நீண்ட கை தென் வான துருவத்தை நோக்கும்.'),
    story: bi('The smallest of the 88 constellations, but one of the most famous. It appears on the flags of Australia, New Zealand, Brazil and others.', '88 கூட்டங்களில் மிகச் சிறியது; ஆனால் மிகப் புகழ்பெற்றது. ஆஸ்திரேலியா, நியூசிலாந்து, பிரேசில் முதலிய நாடுகளின் கொடிகளில் உள்ளது.'),
  },
  {
    id: 'leo', name: bi('Leo', 'சிம்மம்'), meaning: bi('The Lion', 'சிங்கம்'),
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
    bestSeen: bi('March to May evenings', 'மார்ச் முதல் மே வரை மாலையில்'),
    find: bi('A backwards question mark (the “Sickle”) forms the lion’s head, ending in bright Regulus.', 'திருப்பிப் போட்ட கேள்விக்குறி போன்ற “அரிவாள்” சிங்கத்தின் தலை; அதன் முனையில் ஒளிரும் மகம் (ரெகுலஸ்).'),
    story: bi('The Nemean lion defeated by Hercules. One of the few constellations that really looks like its name. The Leonid meteor shower seems to come from here each November.', 'ஹெர்குலிஸ் வென்ற சிங்கம். பெயருக்கேற்ற வடிவம் கொண்ட சில கூட்டங்களில் ஒன்று. ஒவ்வொரு நவம்பரிலும் லியோனிட் விண்கல் மழை இங்கிருந்து வருவது போலத் தெரியும்.'),
  },
]

/** Tamil names of the stars: the nakshatra name where there is one, otherwise the sound of the English name. */
const STARS_TA: Record<string, string> = {
  Polaris: 'துருவ விண்மீன்',
  Betelgeuse: 'திருவாதிரை', Rigel: 'ரிகல்', Bellatrix: 'பெல்லாட்ரிக்ஸ்', Saiph: 'சயிஃப்', Alnitak: 'அல்நிடாக்', Alnilam: 'அல்நிலாம்', Mintaka: 'மின்டாகா', Meissa: 'மெய்சா',
  Dubhe: 'துபே', Merak: 'மெராக்', Phecda: 'ஃபெக்டா', Megrez: 'மெக்ரெஸ்', Alioth: 'அலியோத்', Mizar: 'மிசார்', Alkaid: 'அல்கைட்',
  Caph: 'காஃப்', Schedar: 'ஷெடார்', Navi: 'நவி', Ruchbah: 'ருக்பா', Segin: 'செகின்',
  Graffias: 'கிராஃபியாஸ்', Dschubba: 'ஜூபா', Fang: 'ஃபாங்', Alniyat: 'அல்நியாத்', Antares: 'கேட்டை', Paikauhale: 'பைகவுஹலே', Larawag: 'லாராவாக்', Xamidimura: 'சாமிடிமுரா', Zeta: 'சீட்டா', Eta: 'ஈட்டா', Sargas: 'சர்காஸ்', Iota: 'அயோட்டா', Girtab: 'கிர்தாப்', Shaula: 'ஷௌலா', Lesath: 'லெசாத்',
  Acrux: 'ஆக்ரக்ஸ்', Mimosa: 'மிமோசா', Gacrux: 'காக்ரக்ஸ்', Imai: 'இமாய்',
  Regulus: 'மகம்', 'Eta Leonis': 'ஈட்டா லியோனிஸ்', Algieba: 'அல்ஜீபா', Adhafera: 'அதாஃபெரா', Rasalas: 'ரசாலாஸ்', 'Ras Elased': 'ராஸ் எலாசெட்', Zosma: 'சோஸ்மா', Chertan: 'செர்டான்', Denebola: 'டெனெபோலா',
}
export const starName = (name: string): Bi => [name, STARS_TA[name] ?? name]

export const starsOf = (id: string) => CONSTELLATIONS.find((c) => c.id === id)!.stars
