import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type ReactNode } from 'react'
import { Color, DoubleSide, RingGeometry, type BufferGeometry, type Group, type ShaderMaterialParameters } from 'three'
import { mix, paint, rand } from './geometry'

/** Everything here is measured in radii of the dark disc in the middle. */
const heat = (f: number, n: number) => {
  const t = Math.min(1, Math.max(0, f + (n - 0.5) * 0.22))
  return t < 0.25 ? mix('#fffbea', '#ffd98a', t * 4) : t < 0.6 ? mix('#ffd98a', '#ff8a2c', (t - 0.25) / 0.35) : mix('#ff8a2c', '#7a1c10', (t - 0.6) / 0.4)
}

/** The disc of hot gas: rings of uneven faces, white-hot inside and dull red outside. */
function gasDisc(inner: number, outer: number, around: number, rings: number, relief: number): BufferGeometry {
  const g = new RingGeometry(inner, outer, around, rings)
  const p = g.getAttribute('position')
  const row = around + 1
  for (let i = 0; i < p.count; i++) {
    const [ring, step] = [Math.floor(i / row), i % row % around] // the first and last corner of a ring are the same place
    const edge = ring === 0
    const n = ring * 53 + step
    const a = Math.atan2(p.getY(i), p.getX(i)) + (edge ? 0 : (rand(n) - 0.5) * (3.6 / around))
    const r = Math.hypot(p.getX(i), p.getY(i)) + (edge ? 0 : (rand(n + 400) - 0.5) * ((outer - inner) / rings) * (ring === rings ? 1.5 : 0.7))
    p.setXYZ(i, Math.cos(a) * r, Math.sin(a) * r, (rand(n + 800) - 0.5) * relief)
  }
  return paint(g, (x, y, _z, f) => heat((Math.hypot(x, y) - inner) / (outer - inner), rand(f)))
}

const VERTEX = `
uniform float uBend;
varying vec3 vTone; varying float vSide; varying float vFar;
void main() {
  vTone = color;
  vec3 centre = modelMatrix[3].xyz;
  float size = length(modelMatrix[0].xyz);
  vec3 out_ = (mat3(modelMatrix) * position) / size;
  float far = length(out_);
  if (uBend > 0.0) {
    // Light from behind the hole is bent over the top, and more thinly underneath
    vec3 way = out_ / far;
    far = uBend + (far - uBend) * mix(0.3, 1.0, smoothstep(-0.6, 0.75, way.y));
    out_ = way * far;
  }
  vSide = out_.x;
  vFar = far;
  gl_Position = projectionMatrix * viewMatrix * vec4(centre + out_ * size, 1.0);
}`
const FRAGMENT = `
uniform float uOuter;
varying vec3 vTone; varying float vSide; varying float vFar;
void main() {
  // Gas on the left rushes towards us and looks brighter; on the right it rushes away
  float beam = mix(1.4, 0.34, smoothstep(-2.0, 2.0, vSide));
  gl_FragColor = vec4(min(vTone * beam, vec3(1.0)), 1.0 - smoothstep(uOuter * 0.74, uOuter, vFar));
  #include <colorspace_fragment>
}`

function DiscMaterial({ outer, bend = 0 }: { outer: number; bend?: number }) {
  const args = useMemo<[ShaderMaterialParameters]>(
    () => [{ uniforms: { uOuter: { value: outer }, uBend: { value: bend } }, vertexShader: VERTEX, fragmentShader: FRAGMENT, vertexColors: true, transparent: true, side: DoubleSide }],
    [outer, bend],
  )
  return <shaderMaterial args={args} />
}

/** Turns a flat disc in its own plane. */
function SpinFlat({ speed, children }: { speed: number; children: ReactNode }) {
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += Math.min(dt, 0.05) * speed
  })
  return <group ref={ref}>{children}</group>
}

const BLACK = new Color('#000000')

/**
 * A black hole with its disc of hot gas, seen almost edge-on. The arch over the top is the far side
 * of the same disc: gravity bends its light over the hole towards us.
 */
export function BlackHoleBody() {
  const disc = useMemo(() => gasDisc(1.42, 2.65, 46, 6, 0.07), [])
  const arch = useMemo(() => gasDisc(1.09, 1.75, 40, 4, 0), [])
  return (
    <group rotation={[0, 0, 0.16]}>
      <mesh><icosahedronGeometry args={[1.03, 4]} /><meshBasicMaterial color={BLACK} /></mesh>
      <SpinFlat speed={-0.3}><mesh geometry={arch} renderOrder={1}><DiscMaterial outer={1.8} bend={1.09} /></mesh></SpinFlat>
      {/* The thin, sharp ring of light that circles right at the edge */}
      <mesh renderOrder={2} position={[0, 0, 0.01]}><ringGeometry args={[1.035, 1.075, 40]} /><meshBasicMaterial color="#fff1cf" /></mesh>
      <group rotation={[-1.4, 0, 0]}>
        <SpinFlat speed={0.5}><mesh geometry={disc} renderOrder={3}><DiscMaterial outer={2.7} /></mesh></SpinFlat>
      </group>
    </group>
  )
}
