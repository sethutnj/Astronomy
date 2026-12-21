const PICTURES = import.meta.glob<string>('../assets/topics/*.webp', { eager: true, import: 'default' })

/** The low-poly object that stands for a topic everywhere: home tiles, slide header and glossary. */
export const TopicPicture = ({ id, className }: { id: string; className: string }) => <img src={PICTURES[`../assets/topics/${id}.webp`]} alt="" width={320} height={320} className={className} data-pale={id === 'night-sky' || undefined} />
