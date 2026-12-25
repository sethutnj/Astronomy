import { bi } from '../../lib/bi'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../tamil/lib'
import { useState } from 'react'
import { Segmented } from '../../components/Controls'
import { Callout, DemoSlide, Panel } from '../../components/DemoSlide'
import { Advanced, BasicOnly } from '../../components/LevelContent'
import { GalaxyArt, type GalaxyType } from './GalaxyArt'
import type { Item } from '../../components/lowpoly/items'
import { Stage3D } from '../../components/lowpoly/Stage3D'

const INFO: Record<GalaxyType, { family: Bi; text: Bi; example: Bi }> = {
  E0: { family: bi('Elliptical', 'நீள்வட்டம்'), text: bi('A round ball of old, red-yellow stars. Little gas, so few new stars are born.', 'பழைய, சிவப்பு-மஞ்சள் விண்மீன்களின் உருண்டை. வாயு குறைவு; எனவே புதிய விண்மீன்கள் அரிது.'), example: bi('M87, home of the first black hole ever imaged', 'M87: முதன்முதலில் படமெடுக்கப்பட்ட கருந்துளை இங்கே உள்ளது') },
  E3: { family: bi('Elliptical', 'நீள்வட்டம்'), text: bi('Slightly squashed elliptical. The number says how flat it looks: 0 round, 7 very flat.', 'சற்றே தட்டையான நீள்வட்டம். எண் தட்டைத்தன்மையைக் குறிக்கும்: 0 உருண்டை, 7 மிகத் தட்டை.'), example: bi('M49 in Virgo (about E2–E4)', 'கன்னிக் கூட்டத்தில் M49 (சுமார் E2–E4)') },
  E7: { family: bi('Elliptical', 'நீள்வட்டம்'), text: bi('The flattest ellipticals look like cigars.', 'மிகத் தட்டையான நீள்வட்டத் திரள்கள் சுருட்டு போலத் தெரியும்.'), example: bi('NGC 3115 (borderline, often called S0)', 'NGC 3115 (எல்லையில் உள்ளது; S0 என்றும் அழைப்பர்)') },
  S0: { family: bi('Lenticular', 'வில்லை வடிவம்'), text: bi('Lens-shaped: a disk and bulge but no spiral arms. Halfway between ellipticals and spirals.', 'வில்லை வடிவம்: வட்டும் புடைப்பும் உண்டு, சுருள் கைகள் இல்லை. நீள்வட்டத்துக்கும் சுருளுக்கும் இடைப்பட்டது.'), example: bi('The Spindle Galaxy (NGC 5866)', 'ஸ்பிண்டில் திரள் (NGC 5866)') },
  Sa: { family: bi('Spiral', 'சுருள்'), text: bi('Big bright bulge, tightly wound smooth arms.', 'பெரிய, பிரகாசமான புடைப்பு; இறுக்கமாகச் சுற்றிய சீரான கைகள்.'), example: bi('The Sombrero Galaxy (M104)', 'சோம்பிரேரோ திரள் (M104)') },
  Sb: { family: bi('Spiral', 'சுருள்'), text: bi('Medium bulge and moderately wound arms.', 'நடுத்தரப் புடைப்பு; மிதமாகச் சுற்றிய கைகள்.'), example: bi('Andromeda Galaxy (M31), our big neighbour', 'ஆண்ட்ரோமெடா திரள் (M31), நம் பெரிய அண்டைத் திரள்') },
  Sc: { family: bi('Spiral', 'சுருள்'), text: bi('Small bulge, loose, clumpy arms full of gas and young blue stars.', 'சிறிய புடைப்பு; வாயுவும் இளம் நீல விண்மீன்களும் நிறைந்த தளர்வான கைகள்.'), example: bi('The Whirlpool Galaxy (M51)', 'நீர்ச்சுழல் திரள் (M51)') },
  SBa: { family: bi('Barred spiral', 'பட்டைச் சுருள்'), text: bi('A bar of stars crosses the centre; arms start from its ends. Tightly wound.', 'விண்மீன்களின் பட்டை மையத்தைக் கடக்கிறது; கைகள் அதன் முனைகளில் தொடங்குகின்றன. இறுக்கமான சுருள்.'), example: bi('NGC 4314', 'NGC 4314') },
  SBb: { family: bi('Barred spiral', 'பட்டைச் சுருள்'), text: bi('About two-thirds of spiral galaxies have a bar, including our own.', 'சுருள் திரள்களில் ஏறக்குறைய மூன்றில் இரு பங்குக்குப் பட்டை உண்டு; நம் பால்வெளிக்கும் உண்டு.'), example: bi('The Milky Way (about SBbc) and NGC 1300', 'பால்வெளி (சுமார் SBbc), NGC 1300') },
  SBc: { family: bi('Barred spiral', 'பட்டைச் சுருள்'), text: bi('Small bulge, strong bar, loose arms.', 'சிறிய புடைப்பு, வலுவான பட்டை, தளர்வான கைகள்.'), example: bi('NGC 1073', 'NGC 1073') },
  Irr: { family: bi('Irregular', 'ஒழுங்கற்றது'), text: bi('No clear shape, often pulled about by a bigger neighbour. Lots of gas and star birth.', 'தெளிவான வடிவம் இல்லை; பெரும்பாலும் பெரிய அண்டைத் திரளால் இழுக்கப்பட்டது. வாயு அதிகம்; விண்மீன்கள் நிறையப் பிறக்கின்றன.'), example: bi('The Large and Small Magellanic Clouds', 'பெரிய, சிறிய மெகல்லன் மேகங்கள்') },
}

// Positions on the fork diagram
const POS: Record<GalaxyType, [number, number]> = {
  E0: [55, 195], E3: [150, 195], E7: [245, 195], S0: [340, 195],
  Sa: [470, 75], Sb: [575, 75], Sc: [680, 75],
  SBa: [470, 315], SBb: [575, 315], SBc: [680, 315],
  Irr: [640, 195],
}

const FORK_VIEW = [0, 0, 740, 400] as const
const QUIZ_VIEW = [-60, -60, 120, 120] as const
const FORK_ITEMS = (Object.keys(POS) as GalaxyType[]).map((type): Item => ({ k: 'galaxy', type, x: POS[type][0], y: POS[type][1], r: 37 }))

const FAMILIES = [bi('Elliptical', 'நீள்வட்டம்'), bi('Lenticular', 'வில்லை வடிவம்'), bi('Spiral', 'சுருள்'), bi('Barred spiral', 'பட்டைச் சுருள்'), bi('Irregular', 'ஒழுங்கற்றது')] as const
const QUIZ: GalaxyType[] = ['Sb', 'E3', 'SBc', 'Irr', 'S0', 'Sc', 'E7', 'SBa']

export function TuningForkSlide() {
  const { t } = useLang()
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore')
  const [selected, setSelected] = useState<GalaxyType>('Sb')
  const [q, setQ] = useState(0)
  const [answer, setAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)

  const quizType = QUIZ[q % QUIZ.length]
  const right = answer === INFO[quizType].family[0]

  return (
    <DemoSlide
      fact="tuning-fork"
      kicker="Galaxies · 2"
      title={t("Galaxy shapes: Hubble's tuning fork", 'திரள்களின் வடிவங்கள்: ஹபிளின் கவை')}
      lead={t('In 1926 Edwin Hubble sorted galaxies by shape into a diagram like a tuning fork: smooth ellipticals on the handle, then spirals with and without a central bar on the two prongs.', '1926-இல் எட்வின் ஹபிள் விண்மீன் திரள்களை வடிவப்படி இசைக்கவை போன்ற வரைபடத்தில் வகைப்படுத்தினார்: கைப்பிடியில் சீரான நீள்வட்டத் திரள்கள்; இரு கிளைகளில் பட்டை இல்லாத, பட்டை உள்ள சுருள் திரள்கள்.')}
      visual={
        mode === 'explore' ? (
          <Stage3D
            viewBox={FORK_VIEW}
            className="w-full rounded-2xl border border-space-700 bg-[#03040b]"
            label={t('Hubble tuning fork diagram of galaxy types', 'விண்மீன் திரள் வகைகளின் ஹபிள் இசைக்கவை வரைபடம்')}
            items={FORK_ITEMS}
            under={
              <>
            <path d="M 55 195 L 340 195 M 340 195 Q 385 195 410 75 L 700 75 M 340 195 Q 385 195 410 315 L 700 315" stroke="var(--color-space-700)" strokeWidth={4} fill="none" />
                {(Object.keys(POS) as GalaxyType[]).map((ty) => (
                  <circle key={ty} cx={POS[ty][0]} cy={POS[ty][1]} r={41} fill={ty === selected ? '#1d1b45' : '#05060f'} stroke={ty === selected ? '#8b7cf6' : 'transparent'} strokeWidth={2} />
                ))}
              </>
            }
          >
            {(flat) => (<>
            <text x={150} y={284} fill="var(--color-dim)" fontSize={17} textAnchor="middle">{t('Ellipticals', 'நீள்வட்டத் திரள்கள்')}</text>
            <text x={575} y={18} fill="var(--color-dim)" fontSize={17} textAnchor="middle">{t('Spirals', 'சுருள் திரள்கள்')}</text>
            <text x={575} y={393} fill="var(--color-dim)" fontSize={17} textAnchor="middle">{t('Barred spirals', 'பட்டைச் சுருள் திரள்கள்')}</text>
            <text x={640} y={276} fill="var(--color-dim)" fontSize={17} textAnchor="middle">{t('(not on the fork)', '(கவையில் இல்லை)')}</text>
            {(Object.keys(POS) as GalaxyType[]).map((ty) => {
              const [x, y] = POS[ty]
              const active = ty === selected
              return (
                <g key={ty} transform={`translate(${x} ${y})`} className="cursor-pointer" onClick={() => setSelected(ty)}>
                  <circle r={41} fill="transparent" />
                  {flat && <g transform="scale(0.76)"><GalaxyArt type={ty} /></g>}
                  <text y={57} fill={active ? '#fff' : 'var(--color-dim)'} fontSize={17} fontWeight={600} textAnchor="middle">{ty}</text>
                  <title>{`${t(...INFO[ty].family)} ${ty}`}</title>
                </g>
              )
            })}
            </>)}
          </Stage3D>
        ) : (
          <div className="grid place-items-center rounded-2xl border border-space-700 bg-[#03040b] p-6">
            <Stage3D viewBox={QUIZ_VIEW} maxVh={44} className="w-full" label={t('A mystery galaxy to classify', 'வகைப்படுத்த வேண்டிய மர்மத் திரள்')} items={[{ k: 'galaxy', type: quizType, x: 0, y: 0, r: 50 }]}>
              {(flat) => flat && <GalaxyArt type={quizType} />}
            </Stage3D>
            <p className="mt-2 text-lg">{t('What kind of galaxy is this?', 'இது எந்த வகைத் திரள்?')}</p>
          </div>
        )
      }
      panel={
        <>
          <Panel className="space-y-3">
            <Segmented label={t('Mode', 'முறை')} value={mode} onChange={(v) => { setMode(v); setAnswer(null) }} options={[{ value: 'explore', label: t('Explore', 'ஆராய்க') }, { value: 'quiz', label: t('Sort the galaxy', 'வகைப்படுத்து') }]} />
            {mode === 'quiz' && (
              <div className="grid grid-cols-2 gap-1.5">
                {FAMILIES.map((f) => (
                  <button
                    key={f[0]}
                    type="button"
                    disabled={answer !== null}
                    onClick={() => { setAnswer(f[0]); if (f[0] === INFO[quizType].family[0]) setScore((s) => s + 1) }}
                    className={`rounded-lg border py-2 text-sm ${answer === f[0] ? (right ? 'border-aurora text-aurora' : 'border-[#fb923c] text-[#fb923c]') : 'border-space-700 text-dim enabled:hover:text-star'}`}
                  >
                    {t(...f)}
                  </button>
                ))}
                <button type="button" onClick={() => { setQ((x) => x + 1); setAnswer(null) }} className="rounded-lg bg-sun py-2 text-sm font-semibold text-space-950">{t('Next galaxy →', 'அடுத்த திரள் →')}</button>
              </div>
            )}
          </Panel>
          {mode === 'explore' ? (
            <Panel>
              <div className="text-sm text-sun">{t(...INFO[selected].family)}</div>
              <h2 className="text-2xl font-bold">{t(`Type ${selected}`, `${selected} வகை`)}</h2>
              <p className="mt-2 text-dim">{t(...INFO[selected].text)}</p>
              <p className="mt-2 text-dim"><strong className="text-star">{t('Example:', 'எடுத்துக்காட்டு:')} </strong>{t(...INFO[selected].example)}</p>
            </Panel>
          ) : (
            answer && (
              <Callout color={right ? 'var(--color-aurora)' : '#fb923c'}>
                {right ? t('Correct!', 'சரி!') : t(`Not quite: it's ${INFO[quizType].family[0].toLowerCase()} (${quizType}).`, `இல்லை: இது ${INFO[quizType].family[1]} (${quizType}).`)} {t('Score', 'மதிப்பெண்')} {score} / {q + 1}
              </Callout>
            )
          )}
          <BasicOnly>
            <p className="text-dim">{t("Hubble's diagram is a way of sorting shapes, not a life story: galaxies don't simply move along it as they age.", 'ஹபிளின் வரைபடம் வடிவங்களை வகைப்படுத்தும் வழி மட்டுமே; வாழ்க்கைக் கதை அல்ல: வயதாகும்போது திரள்கள் இதன் வழியே நகர்வதில்லை.')}</p>
          </BasicOnly>
          <Advanced title={t('Colour tells age', 'நிறம் வயதைச் சொல்லும்')}>
            <p>{t('Ellipticals are red and “dead”: mostly old stars, little gas. Spiral arms glow blue from young, hot, short-lived stars forming in gas clouds.', 'நீள்வட்டத் திரள்கள் சிவந்தவை: பெரும்பாலும் பழைய விண்மீன்கள், வாயு குறைவு. சுருள் கைகள் நீலமாக ஒளிர்வது, வாயு மேகங்களில் பிறக்கும் இளம், வெப்பமான, குறைந்த ஆயுளுள்ள விண்மீன்களால்.')}</p>
            <p className="mt-2">{t('Big ellipticals often form when spirals merge, which is next on our tour.', 'சுருள் திரள்கள் இணையும்போது பெரும்பாலும் பெரிய நீள்வட்டத் திரள்கள் உருவாகின்றன; அதை அடுத்து காண்போம்.')}</p>
          </Advanced>
        </>
      }
    />
  )
}
