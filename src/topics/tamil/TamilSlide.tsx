import type { ComponentProps } from 'react'
import { DemoSlide } from '../../components/DemoSlide'
import { Waves } from '../../components/ink/Doodles'

/** The course's usual slide, with the cover's kolam border under its title. */
export function TamilSlide(props: ComponentProps<typeof DemoSlide>) {
  return (
    <DemoSlide
      {...props}
      border={
        <svg viewBox="-3 -12 330 24" className="mt-1.5 mb-1 block h-4 w-auto shrink-0 self-start" aria-hidden="true">
          <Waves x={0} y={0} n={9} />
        </svg>
      }
    />
  )
}
