import { useState } from 'react'
import { useSlideNext } from '../../context/slide-keys'

/** One of `count` things on a slide. The clicker visits each in turn before the slide moves on. */
export function useStep(count: number) {
  const [step, setStep] = useState(0)
  useSlideNext(() => {
    if (step >= count - 1) return false
    setStep(step + 1)
    return true
  })
  return [step, setStep] as const
}
