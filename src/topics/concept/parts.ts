import type { Bi } from '../tamil/lib'

/** What each concept covers, one name per slide. Shown on its card and as the tabs at the top of its slides. */
export const PARTS: Record<string, readonly Bi[]> = {
  'solstice-sunrise': [
    ['What the stones say', 'கற்கள் சொல்வது'],
    ['What the sky shows', 'வானம் காட்டுவது'],
    ['How do we know?', 'எப்படித் தெரியும்?'],
  ],
  'takkolam-eclipse': [
    ['Three inscriptions', 'மூன்று கல்வெட்டுகள்'],
    ['Reading one', 'ஒன்றைப் படிப்போம்'],
    ['The sky that day', 'அன்றைய வானம்'],
    ['How do we know?', 'எப்படித் தெரியும்?'],
  ],
  telescope: [
    ['What it does', 'என்ன செய்கிறது'],
    ['Its story', 'அதன் கதை'],
    ['How it works', 'எப்படி இயங்குகிறது'],
    ['What you see', 'என்ன தெரியும்'],
    ['In Tamil Nadu', 'தமிழ்நாட்டில்'],
  ],
}
