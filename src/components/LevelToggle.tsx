import { useLang } from '../hooks/useLang'
import { useLevel } from '../hooks/useLevel'
import { Segmented } from './Segmented'

export function LevelToggle() {
  const { level, setLevel } = useLevel()
  const { t } = useLang()
  return (
    <Segmented
      label={t('Explanation level', 'விளக்க நிலை')}
      value={level}
      onChange={setLevel}
      options={[
        { value: 'basic', label: t('Basic', 'அடிப்படை') },
        { value: 'advanced', label: t('Advanced', 'மேம்பட்ட') },
      ]}
    />
  )
}
