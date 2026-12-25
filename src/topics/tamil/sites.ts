import type { Bi } from './lib'

export type Site = { name: Bi; since: string; lat: number; lon: number; side: 'l' | 'r'; dy?: number; what: Bi; found: Bi }

/** A simplified outline of Tamil Nadu: [longitude, latitude]. */
export const OUTLINE: [number, number][] = [
  [80.33, 13.45], [80.3, 13.05], [80.2, 12.6], [79.95, 12.15], [79.8, 11.75], [79.77, 11.35], [79.85, 10.9], [79.87, 10.3], [79.5, 10.28], [79.2, 10.05], [78.95, 9.65], [79.0, 9.33], [79.3, 9.25], [78.9, 9.2], [78.4, 9.08], [78.15, 8.85], [78.15, 8.5], [77.95, 8.3], [77.55, 8.08], [77.1, 8.3], [77.25, 8.75], [77.2, 9.3], [77.35, 9.6], [77.2, 10.1], [76.85, 10.3], [76.9, 10.8], [76.5, 11.2], [76.4, 11.6], [76.9, 11.75], [77.4, 11.75], [77.75, 12.1], [77.55, 12.6], [78.0, 12.8], [78.5, 12.75], [78.65, 13.0], [79.2, 13.05], [79.45, 13.3], [80.0, 13.5],
]

export const SITES: Site[] = [
  { name: ['Chennai', 'சென்னை'], since: '1792', lat: 13.08, lon: 80.27, side: 'l', dy: -8, what: ['Madras Observatory: star catalogues, timekeeping, and the meridian that Indian maps were measured from.', 'மதராஸ் வானாய்வகம்: விண்மீன் பட்டியல்கள், நேரக் கணக்கு, இந்திய வரைபடங்களுக்கு அடிப்படையான தீர்க்கக்கோடு.'], found: ['1861: Norman Pogson discovers the asteroid 67 Asia. 1867: Ragoonatha Chary finds the variable star R Reticuli.', '1861: நார்மன் பாக்சன் 67 ஏசியா என்ற சிறுகோளைக் கண்டறிந்தார். 1867: ரகுநாதாச்சாரி R ரெடிகுலி என்ற மாறொளிர் விண்மீனைக் கண்டறிந்தார்.'] },
  { name: ['Kodaikanal', 'கொடைக்கானல்'], since: '1899', lat: 10.23, lon: 77.47, side: 'r', what: ['A Sun observatory 2,343 m up in the Palani hills, with photographs of the Sun going back more than a century.', 'பழனி மலையில் 2,343 மீ உயரத்தில் உள்ள சூரிய வானாய்வகம்; நூறாண்டுக்கும் மேலான சூரியப் படங்கள் இங்குள்ளன.'], found: ['1909: John Evershed sees gas flowing outwards in sunspots.', '1909: சூரியப் புள்ளிகளில் வாயு வெளிநோக்கிப் பாய்வதை ஜான் எவர்ஷெட் கண்டார்.'] },
  { name: ['Kavalur', 'காவலூர்'], since: '1968', lat: 12.58, lon: 78.83, side: 'l', dy: 6, what: ['Vainu Bappu Observatory in the Javadi hills. Its 2.3 m telescope, designed and built in India, opened in 1986.', 'ஜவ்வாது மலையில் உள்ள வைணு பாப்பு வானாய்வகம். இந்தியாவிலேயே வடிவமைத்துக் கட்டப்பட்ட 2.3 மீ தொலைநோக்கி 1986-இல் திறக்கப்பட்டது.'], found: ['1972: signs of an atmosphere on Jupiter’s moon Ganymede. 1977: helps confirm the rings of Uranus. 1988: the asteroid 4130 Ramanujan.', '1972: வியாழனின் நிலவான கனிமீடில் வளிமண்டல அறிகுறி. 1977: யுரேனஸின் வளையங்களை உறுதிசெய்ய உதவியது. 1988: 4130 ராமானுஜன் சிறுகோள்.'] },
  { name: ['Ooty', 'உதகை'], since: '1970', lat: 11.38, lon: 76.67, side: 'r', what: ['A radio telescope 530 m long and 30 m wide, designed under Govind Swarup.', '530 மீ நீளமும் 30 மீ அகலமும் கொண்ட வானொலித் தொலைநோக்கி; கோவிந்த் ஸ்வரூப் தலைமையில் வடிவமைக்கப்பட்டது.'], found: ['Measured the sizes of hundreds of distant radio galaxies as the Moon passed in front of them.', 'நிலா முன்னால் கடக்கும்போது, நூற்றுக்கணக்கான தொலைதூர வானொலி விண்மீன் திரள்களின் அளவை அளந்தது.'] },
  { name: ['Kolli Hills', 'கொல்லிமலை'], since: '2026', lat: 11.25, lon: 78.35, side: 'r', what: ['Tamil Nadu’s first dark sky park, in the Ariyur Shola forest of Namakkal district.', 'தமிழ்நாட்டின் முதல் இருள்வானப் பூங்கா; நாமக்கல் மாவட்டம் அரியூர் சோலைக் காட்டில் உள்ளது.'], found: ['Its job is to protect the night: about 1.5 km around it is kept free of artificial light.', 'இரவைக் காப்பதே இதன் பணி: சுற்றிலும் சுமார் 1.5 கி.மீ வரை செயற்கை ஒளி இல்லை.'] },
]

export const px = (lon: number) => 130 + (lon - 76.3) * 92
export const py = (lat: number) => 20 + (13.6 - lat) * 92

export const COAST = OUTLINE.map(([a, b]) => [px(a), py(b)] as const)
export const HILLS = SITES.filter((s) => s.name[0] !== 'Chennai').map((s) => [px(s.lon), py(s.lat)] as const)

export const VIEW = [112, 14, 400, 530] as const
