import { useLang } from '../hooks/useLang'
import { Segmented } from './Segmented'

export function LanguageToggle() {
  const { lang, setLang } = useLang()
  return (
    <Segmented
      label="Language / மொழி"
      value={lang}
      onChange={setLang}
      options={[
        { value: 'en', label: 'EN', title: 'English', lang: 'en' },
        { value: 'ta', label: 'தமிழ்', title: 'Tamil', lang: 'ta' },
      ]}
    />
  )
}
