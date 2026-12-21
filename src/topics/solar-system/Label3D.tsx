import { useEffect, useMemo } from 'react'
import { CanvasTexture, LinearFilter, SRGBColorSpace } from 'three'

/** A text label drawn to a canvas and shown as a camera-facing sprite (no DOM, works offline). */
export function Label3D({ text, position, highlight = false, height = 2.6 }: { text: string; position: [number, number, number]; highlight?: boolean; height?: number }) {
  const { texture, aspect } = useMemo(() => {
    const scale = 4
    const font = `600 ${14 * scale}px ui-sans-serif, system-ui, sans-serif`
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    ctx.font = font
    const padX = 8 * scale
    const w = Math.ceil(ctx.measureText(text).width + padX * 2)
    const h = 24 * scale
    canvas.width = w
    canvas.height = h
    ctx.font = font
    ctx.fillStyle = highlight ? 'rgba(245,243,231,0.95)' : 'rgba(5,6,15,0.7)'
    ctx.beginPath()
    ctx.roundRect(0, 0, w, h, 6 * scale)
    ctx.fill()
    ctx.fillStyle = highlight ? '#05060f' : '#f5f3e7'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, padX, h / 2 + scale)
    const tex = new CanvasTexture(canvas)
    tex.colorSpace = SRGBColorSpace
    tex.minFilter = LinearFilter
    return { texture: tex, aspect: w / h }
  }, [text, highlight])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <sprite position={position} scale={[height * aspect, height, 1]} renderOrder={10}>
      <spriteMaterial map={texture} transparent depthTest={false} depthWrite={false} />
    </sprite>
  )
}
