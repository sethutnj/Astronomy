import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import { AdditiveBlending, BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Object3D, Quaternion, Vector3, type Group, type InstancedMesh, type ShaderMaterialParameters } from 'three'
import { BlackHoleBody } from './BlackHole'
import { galaxyPitch, galaxyShape } from './galaxy'
import * as geo from './geometry'
import { moonGeometry } from './moon'
import { Moonland } from './Moonbase'
import { gasShape, type GasKind } from './nebula'
import { planetGeometry, POSE } from './planets'
import { sunGeometry } from './sun'
import { GasMaterial, HaloMaterial, StarMaterial, SunMaterial } from './SunMaterial'
import { STAR_LOOKS, starSurface } from './stars'
import type { Item, Pt, ViewBox } from './items'

/** Distance from the viewer's eye to the picture plane (z = 0). */
const EYE = 900

/** Where the eye is, so objects at any depth can be placed at an exact spot on the picture. */
const Eye = createContext<{ x: number; y: number }>({ x: 0, y: 0 })

/** World position that appears at picture position (x, y) from depth z, and the size correction. */
function useSpot(x: number, y: number, z: number) {
  const eye = useContext(Eye)
  const k = (EYE - z) / EYE
  return { position: [eye.x + (x - eye.x) * k, eye.y + (-y - eye.y) * k, z] as [number, number, number], k }
}

/**
 * An off-centre camera: the picture plane always matches the SVG's viewBox exactly,
 * while the eye may sit higher so that the ground can be seen from above.
 */
function Camera({ viewBox: [x, y, w, h], lift }: { viewBox: ViewBox; lift: number }) {
  const camera = useThree((s) => s.camera)
  const invalidate = useThree((s) => s.invalidate)
  useLayoutEffect(() => {
    const [cx, cy] = [x + w / 2, -(y + h / 2) + lift]
    const near = 100
    const s = near / EYE
    camera.position.set(cx, cy, EYE)
    camera.rotation.set(0, 0, 0)
    camera.projectionMatrix.makePerspective((x - cx) * s, (x + w - cx) * s, (-y - cy) * s, (-y - h - cy) * s, near, 4000)
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    camera.updateMatrixWorld()
    invalidate()
  }, [camera, invalidate, x, y, w, h, lift])
  return null
}

/** The turn that makes a body face the eye, so one near the edge of the picture is not seen from the side. */
function useFacing([x, y, z]: readonly [number, number, number]) {
  const eye = useContext(Eye)
  return useMemo(() => new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), new Vector3(eye.x - x, eye.y - y, EYE - z).normalize()), [eye, x, y, z])
}
const Facing = ({ position, children }: { position: readonly [number, number, number]; children: ReactNode }) => <group quaternion={useFacing(position)}>{children}</group>

function useGeometry(make: () => BufferGeometry, deps: string) {
  // eslint-disable-next-line react-hooks/exhaustive-deps -- `deps` names everything the shape depends on
  const g = useMemo(() => make(), [deps])
  useEffect(() => () => g.dispose(), [g])
  return g
}

const rad = (deg: number) => (deg * Math.PI) / 180
/** With "reduce motion" set, nothing moves by itself: the view is redrawn only when a control changes. */
const STILL = window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Turns its children about their own axis: to a fixed angle, or slowly by itself. */
function Spin({ speed, turn, start = 0, tilt = 0, pitch = 14, children }: { speed: number; start?: number; turn?: number; tilt?: number; pitch?: number; children: ReactNode }) {
  const ref = useRef<Group>(null)
  useLayoutEffect(() => {
    if (turn === undefined && ref.current) ref.current.rotation.y = rad(start)
  }, [turn, start])
  useFrame((_, dt) => {
    if (turn === undefined && ref.current) ref.current.rotation.y += Math.min(dt, 0.05) * speed
  })
  return (
    <group rotation={[0, 0, rad(tilt)]}>
      <group rotation={[rad(pitch), 0, 0]}>
        <group ref={ref} rotation={turn === undefined ? undefined : [0, rad(turn), 0]}>{children}</group>
      </group>
    </group>
  )
}

const LIT_VERTEX = `
varying vec3 vTone; varying vec3 vOut; varying vec3 vAt;
void main() {
  vTone = color;
  vOut = mat3(modelMatrix) * position;
  vec4 at = modelMatrix * vec4(position, 1.0);
  vAt = at.xyz;
  gl_Position = projectionMatrix * viewMatrix * at;
}`
/** Every face keeps its own shade, but the day-night line is a true circle around the body. */
const LIT_FRAGMENT = `
uniform vec3 uSun; uniform vec3 uTint; uniform float uNight;
varying vec3 vTone; varying vec3 vOut; varying vec3 vAt;
void main() {
  vec3 face = normalize(cross(dFdx(vAt), dFdy(vAt)));
  float facet = 0.84 + 0.3 * dot(face, normalize(vec3(-0.4, 0.6, 0.7)));
  float day = smoothstep(-0.05, 0.08, dot(normalize(vOut), normalize(uSun)));
  gl_FragColor = vec4(vTone * uTint * facet * mix(uNight, 1.0, day), 1.0);
  #include <colorspace_fragment>
}`

/** Lit from the given direction to the Sun, with a real night side. */
function SunlitMaterial({ sun, night = 0.07, tint = '#ffffff' }: { sun: readonly [number, number, number]; night?: number; tint?: string }) {
  const args = useMemo<[ShaderMaterialParameters]>(
    () => [{ uniforms: { uSun: { value: new Vector3() }, uTint: { value: new Color() }, uNight: { value: 0 } }, vertexShader: LIT_VERTEX, fragmentShader: LIT_FRAGMENT, vertexColors: true }],
    [],
  )
  return <shaderMaterial args={args} uniforms-uSun-value={[...sun]} uniforms-uTint-value={tint} uniforms-uNight-value={night} />
}

function Sun({ x, y, r, z = 0, depth = r, color, detail = 1 }: Extract<Item, { k: 'sun' }>) {
  const { position, k } = useSpot(x, y, z)
  const g = useGeometry(() => (color ? geo.starGeometry(detail) : sunGeometry(detail)), `${!color} ${detail}`)
  return (
    <group position={position} scale={[r * k, r * k, Math.min(r, depth) * k]}>
      <Spin speed={color ? 0.25 : 0.12}>
        <mesh geometry={g}>{color ? <meshBasicMaterial vertexColors color={color} /> : <SunMaterial />}</mesh>
      </Spin>
    </group>
  )
}

function Star({ x, y, r, z = 0, type, color, halo, detail = 1 }: Extract<Item, { k: 'star' }>) {
  const { position, k } = useSpot(x, y, z)
  const g = useGeometry(() => starSurface(type, detail), `${type} ${detail}`)
  const { speed, edge } = STAR_LOOKS[type]
  return (
    <group position={position} scale={r * k}>
      {halo && <Glow color={color} size={(halo / r) * 2} inner={(r / halo) * 0.92} />}
      <Spin speed={speed}><mesh geometry={g}><StarMaterial color={color} edge={edge} /></mesh></Spin>
    </group>
  )
}

/** The Moon always shows us the same side, so it does not turn by itself. */
const MOON_POSE = { tilt: 0, pitch: 0, speed: 0, start: 0 }

function Rock(item: Extract<Item, { k: 'moon' | 'earth' | 'planet' }>) {
  const { x, y, r, z = 0, depth = r, turn, sun, night, tint } = item
  const id = item.k === 'planet' ? item.id : item.k
  const pose = id === 'moon' ? MOON_POSE : POSE[id]
  const { position, k } = useSpot(x, y, z)
  const detail = item.detail ?? (id === 'earth' ? 3 : 1)
  const g = useGeometry(() => (id === 'moon' ? moonGeometry(detail) : planetGeometry(id, detail)), `${id} ${detail}`)
  const facing = useFacing(position)
  const light = sun && new Vector3(...sun).applyQuaternion(facing).toArray()
  return (
    <group position={position} scale={[r * k, r * k, Math.min(r, depth) * k]}>
      <group quaternion={facing}>
        <Spin speed={pose.speed} turn={turn} start={pose.start} pitch={item.pitch ?? pose.pitch} tilt={item.tilt ?? pose.tilt}>
          <mesh geometry={g}>{light ? <SunlitMaterial sun={light} night={night} tint={tint} /> : <meshStandardMaterial vertexColors flatShading roughness={0.9} color={tint ?? '#ffffff'} />}</mesh>
        </Spin>
      </group>
    </group>
  )
}

function Ball({ x, y, r, z = 0, color, glow, turn, pitch, tilt, sun, night, detail = 1 }: Extract<Item, { k: 'ball' }>) {
  const { position, k } = useSpot(x, y, z)
  const g = useGeometry(() => geo.ballGeometry(color, detail), `${color} ${detail}`)
  return (
    <group position={position} scale={r * k}>
      <Spin speed={0.4} turn={turn} pitch={pitch} tilt={tilt}>
        <mesh geometry={g}>{sun ? <SunlitMaterial sun={sun} night={night} /> : <meshStandardMaterial vertexColors flatShading roughness={0.8} emissive={color} emissiveIntensity={glow ? 0.45 : 0.12} />}</mesh>
      </Spin>
    </group>
  )
}

function Gem({ x, y, r, z = 0, color }: Extract<Item, { k: 'gem' }>) {
  const { position, k } = useSpot(x, y, z)
  return (
    <group position={position} scale={r * k}>
      <Spin speed={0.6}>
        <mesh><octahedronGeometry /><meshStandardMaterial color={color} flatShading emissive={color} emissiveIntensity={0.35} /></mesh>
      </Spin>
    </group>
  )
}

const dummy = new Object3D()

function Stars({ pts, color, z = 0 }: Extract<Item, { k: 'stars' }>) {
  const ref = useRef<InstancedMesh>(null)
  const eye = useContext(Eye)
  const invalidate = useThree((s) => s.invalidate)
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const k = (EYE - z) / EYE
    pts.forEach(([x, y, r], i) => {
      dummy.position.set(eye.x + (x - eye.x) * k, eye.y + (-y - eye.y) * k, z)
      dummy.rotation.set(0.4, i, 0.3)
      dummy.scale.setScalar(r * k)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
    invalidate()
  }, [pts, z, eye, invalidate])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, pts.length]} frustumCulled={false}>
      <octahedronGeometry />
      <meshStandardMaterial color={color} flatShading emissive={color} emissiveIntensity={0.55} />
    </instancedMesh>
  )
}

function Stone({ x, y, h, lit }: Extract<Item, { k: 'stone' }>) {
  const seed = Math.round(x)
  const g = useGeometry(() => geo.stoneGeometry(seed), String(seed))
  return (
    <mesh geometry={g} position={[x, -y, 0]} scale={h}>
      <meshStandardMaterial vertexColors flatShading roughness={0.95} color={lit ? '#ffb765' : '#ffffff'} emissive="#ff7a1a" emissiveIntensity={lit ? 0.22 : 0} />
    </mesh>
  )
}

function Palm({ x, y, h, z = 0 }: Extract<Item, { k: 'palm' }>) {
  const { position, k } = useSpot(x, y, z)
  return (
    <group position={position} scale={h * k}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0.03 * i, 0.1 + i * 0.2, 0]} rotation={[0, i, -0.04]}>
          <cylinderGeometry args={[0.05 - i * 0.005, 0.066 - i * 0.005, 0.21, 6]} />
          <meshStandardMaterial color={i % 2 ? '#6b5270' : '#59456a'} flatShading />
        </mesh>
      ))}
      {/* Palmyra: a round head of stiff fan leaves */}
      {Array.from({ length: 11 }, (_, i) => {
        const a = -2.1 + (i / 10) * 4.2
        return (
          <group key={i} position={[0.1, 0.84, ((i % 3) - 1) * 0.05]} rotation={[((i % 3) - 1) * 0.35, 0, a]}>
            <mesh position={[0, 0.19, 0]} rotation={[0, i, 0]} scale={[1, 1, 0.35]}>
              <coneGeometry args={[0.105, 0.3, 4]} />
              <meshStandardMaterial color={i % 2 ? '#3f9a74' : '#2f7d63'} flatShading />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function Ground({ y, horizon, colors, viewBox }: Extract<Item, { k: 'ground' }> & { viewBox: ViewBox }) {
  const eye = useContext(Eye)
  const drop = eye.y + y
  // Depth at which the ground reaches a given height on the picture.
  const depthAt = (py: number) => EYE - (EYE * drop) / (eye.y + py)
  const far = depthAt(horizon)
  const near = depthAt(viewBox[1] + viewBox[3] + 6)
  const width = viewBox[2] * 1.5
  const g = useGeometry(() => geo.groundGeometry(width, far, near, colors), [width, far, near, ...colors].join())
  return <mesh geometry={g} position={[eye.x, -y, 0]}><meshStandardMaterial vertexColors flatShading roughness={1} /></mesh>
}

const UP = new Vector3(0, 1, 0)
/** Middle, length and turn for a bar joining two picture points. */
function between(from: Pt, to: Pt) {
  const d = new Vector3(to[0] - from[0], from[1] - to[1], 0)
  const length = Math.max(d.length(), 0.01)
  return { mid: [(from[0] + to[0]) / 2, -(from[1] + to[1]) / 2] as const, length, turn: new Quaternion().setFromUnitVectors(UP, d.normalize()) }
}

function Rod({ from, to, r, color, z = 0 }: Extract<Item, { k: 'rod' }>) {
  const { mid, length, turn } = between(from, to)
  return (
    <mesh position={[mid[0], mid[1], z]} quaternion={turn} scale={[r, length, r]}>
      <cylinderGeometry args={[1, 1, 1, 6]} />
      <meshStandardMaterial color={color} flatShading emissive={color} emissiveIntensity={0.25} />
    </mesh>
  )
}

function Shadow({ x1, x2, y }: Extract<Item, { k: 'shadow' }>) {
  return (
    <mesh position={[(x1 + x2) / 2, -y + 1.2, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[Math.max(Math.abs(x2 - x1), 0.01), 26, 1]}>
      <planeGeometry />
      <meshBasicMaterial color="#120b08" transparent opacity={0.85} />
    </mesh>
  )
}

function Meteor({ from, to, burning, fade }: Extract<Item, { k: 'meteor' }>) {
  const { mid, length, turn } = between(to, from)
  const g = useGeometry(() => geo.emberGeometry(), 'meteor')
  return (
    <>
      {[[8, 0.35, '#ff7a2a'], [4.5, 0.8, '#ffd27a']].map(([r, o, c]) => (
        <mesh key={c} position={[mid[0], mid[1], 0]} quaternion={turn} scale={[r as number, length, r as number]}>
          <coneGeometry args={[1, 1, 6]} />
          <meshBasicMaterial color={c} transparent opacity={(o as number) * fade} depthWrite={false} />
        </mesh>
      ))}
      {burning && (
        <group position={[to[0], -to[1], 6]} scale={12}>
          <Spin speed={5}><mesh geometry={g}><meshBasicMaterial vertexColors /></mesh></Spin>
        </group>
      )}
    </>
  )
}

function Box({ x, y, w, h, color, z = 0 }: Extract<Item, { k: 'box' }>) {
  return (
    <mesh position={[x + w / 2, -(y + h / 2), z]} scale={[Math.max(w, 0.01), h, h]}>
      <boxGeometry />
      <meshStandardMaterial color={color} flatShading emissive={color} emissiveIntensity={0.15} />
    </mesh>
  )
}

function Wedge({ r0, r1, a0, a1, color, raised }: Extract<Item, { k: 'wedge' }>) {
  const g = useGeometry(() => geo.wedgeGeometry(r0, r1, a0, a1), [r0, r1, a0, a1].join())
  return (
    <mesh geometry={g} position={[0, 0, raised ? 14 : 0]}>
      <meshStandardMaterial color={color} flatShading roughness={0.85} emissive={color} emissiveIntensity={0.08} />
    </mesh>
  )
}

function Disc({ r, color }: Extract<Item, { k: 'disc' }>) {
  const g = useGeometry(() => geo.discGeometry(r), String(r))
  return <mesh geometry={g} position={[0, 0, -10]}><meshStandardMaterial color={color} flatShading /></mesh>
}

function Land({ outline, hills }: Extract<Item, { k: 'land' }>) {
  const slab = useGeometry(() => geo.slabGeometry(outline), 'slab')
  const relief = useGeometry(() => geo.reliefGeometry(outline, hills), 'relief')
  return (
    <>
      <mesh geometry={slab}><meshStandardMaterial color="#2b7a6a" flatShading /></mesh>
      <mesh geometry={relief}><meshStandardMaterial vertexColors flatShading side={DoubleSide} roughness={0.9} /></mesh>
    </>
  )
}

function BlackHole({ x, y, r, z = 0 }: Extract<Item, { k: 'blackhole' }>) {
  const { position, k } = useSpot(x, y, z)
  return (
    <group position={position} scale={r * k}>
      <Glow color="#ff7a2a" size={5.6} inner={0.2} />
      <Facing position={position}><BlackHoleBody /></Facing>
    </group>
  )
}

function Galaxy({ x, y, r, z = 0, depth = r, type, turn, pitch, tilt = 0 }: Extract<Item, { k: 'galaxy' }>) {
  const { position, k } = useSpot(x, y, z)
  const { gas, solid } = useMemo(() => galaxyShape(type), [type])
  return (
    <group position={position} scale={[r * k, r * k, Math.min(r, depth) * k]}>
      <Facing position={position}>
        <Spin speed={0.05} turn={turn} pitch={pitch ?? galaxyPitch(type)} tilt={tilt}>
          <mesh geometry={solid}><meshBasicMaterial vertexColors /></mesh>
          <mesh geometry={gas}><GasMaterial strength={0.36} /></mesh>
        </Spin>
      </Facing>
    </group>
  )
}

/** Gas and the solid pieces inside it. The shapes are shared, so they are not thrown away with the slide. */
function Gas({ kind, strength }: { kind: GasKind; strength: number }) {
  const { gas, solid } = useMemo(() => gasShape(kind), [kind])
  return (
    <>
      <mesh geometry={solid}><meshBasicMaterial vertexColors /></mesh>
      <mesh geometry={gas}><GasMaterial strength={strength} /></mesh>
    </>
  )
}

/** A soft round glow behind a body, `size` wide. */
const Glow = ({ color, size, inner = 0 }: { color: string; size: number; inner?: number }) => (
  <mesh scale={size} position={[0, 0, -0.01]} renderOrder={-1}><planeGeometry /><HaloMaterial color={color} inner={inner} /></mesh>
)

function Cloud({ x, y, r, z = 0, type }: Extract<Item, { k: 'cloud' }>) {
  const { position, k } = useSpot(x, y, z)
  const ring = type === 'ring'
  return (
    <group position={position} scale={r * k}>
      <Glow color={ring ? '#3a7fd0' : '#a03a78'} size={ring ? 1.5 : 1.9} />
      <Spin speed={ring ? 0.05 : 0.06} pitch={ring ? 62 : 4} tilt={ring ? 18 : 0}><Gas kind={type} strength={ring ? 0.36 : 0.2} /></Spin>
    </group>
  )
}

function Burst({ x, y, r, z = 0 }: Extract<Item, { k: 'burst' }>) {
  const { position, k } = useSpot(x, y, z)
  const g = useGeometry(() => starSurface('giant', 2), 'giant')
  const ref = useRef<Group>(null)
  // A slow swell, never a flash
  useFrame(({ clock }) => {
    if (!STILL) ref.current?.scale.setScalar(0.96 + 0.05 * Math.sin(clock.elapsedTime * 0.9))
  })
  return (
    <group position={position} scale={r * k}>
      <Glow color="#ff8a3c" size={2.2} inner={0.25} />
      <group ref={ref}>
        <Spin speed={0.08}>
          <mesh geometry={g} scale={0.3}><StarMaterial color="#ffe7a6" edge={[1, 0.62, 0.3]} /></mesh>
          <Gas kind="explosion" strength={0.4} />
        </Spin>
      </group>
    </group>
  )
}

function Pulsar({ x, y, r, z = 0 }: Extract<Item, { k: 'pulsar' }>) {
  const { position, k } = useSpot(x, y, z)
  const g = useGeometry(() => starSurface('compact'), 'compact')
  return (
    <group position={position} scale={r * k}>
      <Spin speed={3} tilt={-12}>
        <mesh geometry={g} scale={0.16}><StarMaterial color="#dbeafe" edge={STAR_LOOKS.compact.edge} /></mesh>
        <group rotation={[0, 0, 0.75]}>
          {[1, -1].map((side) => (
            <mesh key={side} position={[0, side * 0.56, 0]} rotation={[side > 0 ? Math.PI : 0, 0, 0]}>
              <coneGeometry args={[0.17, 0.84, 7, 1, true]} />
              <meshBasicMaterial color="#93c5fd" transparent opacity={0.45} side={DoubleSide} depthWrite={false} />
            </mesh>
          ))}
        </group>
      </Spin>
    </group>
  )
}

function Drum({ x, y, r, h, color }: Extract<Item, { k: 'drum' }>) {
  return (
    <mesh position={[x, -(y + h / 2), 0]} scale={[r, Math.max(h, 0.01), r]}>
      <cylinderGeometry args={[1, 1, 1, 9]} />
      <meshStandardMaterial color={color} flatShading />
    </mesh>
  )
}

function Cone({ x, y, r, h, color, z = 0, snow }: Extract<Item, { k: 'cone' }>) {
  const { position, k } = useSpot(x, y, z)
  return (
    <group position={position} scale={[r * k, h * k, Math.min(r, 60) * k]}>
      <mesh position={[0, 0.5, 0]}><coneGeometry args={[1, 1, 7]} /><meshStandardMaterial color={color} flatShading /></mesh>
      {snow && <mesh position={[0, 0.855, 0]}><coneGeometry args={[0.32, 0.31, 7]} /><meshStandardMaterial color="#ffffff" flatShading /></mesh>}
    </group>
  )
}

function Flame({ x, y, r, h }: Extract<Item, { k: 'flame' }>) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!STILL) ref.current?.scale.set(1, 1 + 0.16 * Math.sin(clock.elapsedTime * 31), 1)
  })
  return (
    <group position={[x, -y, 0]}>
      <group ref={ref}>
        {[[1, 1, '#ff7a2a'], [0.55, 0.68, '#ffe08a']].map(([w, l, c], i) => (
          <mesh key={i} position={[0, (-h * (l as number)) / 2, i * r]} rotation={[Math.PI, 0, 0]} scale={[r * (w as number), h * (l as number), r * (w as number)]}>
            <coneGeometry args={[1, 1, 7]} />
            <meshBasicMaterial color={c as string} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/** Body parts as [x, y, width, height, lean] in units of the person's height. */
const LIMBS = [[-0.09, 0.23, 0.1, 0.46, -0.1], [0.09, 0.23, 0.1, 0.46, 0.1], [-0.21, 0.71, 0.075, 0.34, 0.75], [0.21, 0.71, 0.075, 0.34, -0.75]] as const

function Person({ x, y, h, color, z = 0, jump = 0, air = 1 }: Extract<Item, { k: 'person' }>) {
  const { position, k } = useSpot(x, y, z)
  const ref = useRef<Group>(null)
  const time = useRef(0)
  useFrame((_, dt) => {
    if (!ref.current) return
    // Up and down under constant gravity, then a short rest on the ground.
    time.current = (time.current + Math.min(dt, 0.1)) % (air + 0.4)
    const t = Math.min(time.current / air, 1)
    ref.current.position.y = STILL ? jump / h : (jump / h) * 4 * t * (1 - t)
  })
  return (
    <group position={position} scale={h * k}>
      <group ref={ref}>
        <mesh position={[0, 0.9, 0]} scale={0.115}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#c98a5e" flatShading /></mesh>
        <mesh position={[0, 0.61, 0]} rotation={[0, 0.5, 0]}><cylinderGeometry args={[0.17, 0.12, 0.36, 6]} /><meshStandardMaterial color={color} flatShading emissive={color} emissiveIntensity={0.15} /></mesh>
        {LIMBS.map(([lx, ly, w, l, lean], i) => (
          <mesh key={i} position={[lx, ly, 0]} rotation={[0, 0, lean]}><boxGeometry args={[w, l, w]} /><meshStandardMaterial color={i < 2 ? '#3f4f94' : '#c98a5e'} flatShading /></mesh>
        ))}
      </group>
    </group>
  )
}

function Taj({ x, y, h, z = 0 }: Extract<Item, { k: 'taj' }>) {
  const { position, k } = useSpot(x, y, z)
  const marble = <meshStandardMaterial color="#efeae0" flatShading emissive="#efeae0" emissiveIntensity={0.12} />
  return (
    <group position={position} scale={[h * k, h * k, Math.min(h, 60) * k]}>
      <mesh position={[0, 0.06, 0]}><boxGeometry args={[1.3, 0.12, 0.6]} />{marble}</mesh>
      <mesh position={[0, 0.32, 0]}><cylinderGeometry args={[0.43, 0.43, 0.42, 8]} />{marble}</mesh>
      <mesh position={[0, 0.32, 0.4]}><boxGeometry args={[0.16, 0.3, 0.02]} /><meshStandardMaterial color="#6f7396" /></mesh>
      <mesh position={[0, 0.68, 0]} scale={[0.23, 0.26, 0.23]}><icosahedronGeometry args={[1, 1]} />{marble}</mesh>
      <mesh position={[0, 0.96, 0]}><coneGeometry args={[0.03, 0.12, 5]} />{marble}</mesh>
      {[-0.3, 0.3].map((dx) => <mesh key={dx} position={[dx, 0.58, 0.1]} scale={0.09}><icosahedronGeometry args={[1, 1]} />{marble}</mesh>)}
      {[-0.6, 0.6].map((dx) => (
        <group key={dx} position={[dx, 0, 0.1]}>
          <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.025, 0.04, 0.72, 6]} />{marble}</mesh>
          <mesh position={[0, 0.79, 0]} scale={0.045}><icosahedronGeometry args={[1, 0]} />{marble}</mesh>
        </group>
      ))}
    </group>
  )
}

function Station({ x, y, r, angle, dim }: Extract<Item, { k: 'station' }>) {
  const panel = dim ? '#46506e' : '#ffb347'
  return (
    <group position={[x, -y, 10]} rotation={[0.5, 0, angle]} scale={r}>
      <mesh rotation={[0, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 1.1, 7]} /><meshStandardMaterial color={dim ? '#7b8296' : '#eef0f6'} flatShading /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 2, 5]} /><meshStandardMaterial color="#9aa0b5" flatShading /></mesh>
      {[-0.72, 0.72].map((dx) => <mesh key={dx} position={[dx, 0, 0]}><boxGeometry args={[0.62, 0.8, 0.05]} /><meshStandardMaterial color={panel} emissive={panel} emissiveIntensity={dim ? 0 : 0.35} flatShading /></mesh>)}
    </group>
  )
}

const FOIL = <meshStandardMaterial color="#e0a63a" flatShading roughness={0.5} emissive="#e0a63a" emissiveIntensity={0.18} />
const STEEL = <meshStandardMaterial color="#e6e9f2" flatShading roughness={0.7} />
/** Foil-wrapped body, a dish and two solar wings, about two units wide. */
function Craft() {
  return (
    <>
      <mesh><boxGeometry args={[0.4, 0.5, 0.4]} />{FOIL}</mesh>
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.03, 0.03, 0.8, 5]} />{STEEL}</mesh>
      {[-1, 1].map((side) => [0, 1].map((i) => (
        <mesh key={`${side}${i}`} position={[side * (0.5 + i * 0.32), 0, 0]} rotation={[0.35, 0, 0]}>
          <boxGeometry args={[0.29, 0.46, 0.03]} />
          <meshStandardMaterial color={i ? '#2f62c4' : '#3f7ce0'} flatShading roughness={0.4} emissive="#2a5bd0" emissiveIntensity={0.3} />
        </mesh>
      )))}
      <mesh position={[0, -0.37, 0.06]} rotation={[0.35, 0, 0]}><coneGeometry args={[0.24, 0.16, 8]} />{STEEL}</mesh>
      <mesh position={[0.1, 0.38, 0]}><cylinderGeometry args={[0.015, 0.015, 0.3, 4]} />{STEEL}</mesh>
    </>
  )
}

function Satellite({ x, y, r, orbit }: Extract<Item, { k: 'satellite' }>) {
  const eye = useContext(Eye)
  const ref = useRef<Group>(null)
  const age = useRef(0)
  // Where the craft is after a part `turns` of its orbit, exactly over the same ellipse at every depth.
  const at = useCallback(
    (turns: number, out: Vector3) => {
      if (!orbit) return out.set(x, -y, 0)
      const s = turns * Math.PI * 2
      const [u, v, l] = [Math.cos(s) * orbit.a, Math.sin(s) * orbit.b, rad(orbit.lean)]
      const z = Math.sin(s) * orbit.depth
      const k = (EYE - z) / EYE
      const [px, py] = [x + u * Math.cos(l) - v * Math.sin(l), -y + u * Math.sin(l) + v * Math.cos(l)]
      return out.set(eye.x + (px - eye.x) * k, eye.y + (py - eye.y) * k, z)
    },
    [x, y, orbit, eye],
  )
  const path = useGeometry(() => {
    const g = new BufferGeometry()
    if (!orbit) return g
    g.setFromPoints(Array.from({ length: 180 }, (_, i) => at(i / 180, new Vector3())))
    // The path fades out where it comes to the front, so it never looks like a crack across the planet.
    const tone = new Color(orbit.color)
    const shade = Array.from({ length: 180 }, (_, i) => Math.max(0, Math.min(1, 0.55 - Math.sin((i / 90) * Math.PI) * 1.4)) * 0.45)
    g.setAttribute('color', new Float32BufferAttribute(shade.flatMap((s) => [tone.r * s, tone.g * s, tone.b * s]), 3))
    return g
  }, JSON.stringify([x, y, orbit, eye]))
  useLayoutEffect(() => {
    if (ref.current) at(orbit?.start ?? 0, ref.current.position)
  }, [at, orbit])
  useFrame((_, dt) => {
    if (STILL || !orbit || !ref.current) return
    age.current += Math.min(dt, 0.1) / orbit.seconds
    at(orbit.start + age.current, ref.current.position)
  })
  return (
    <>
      {orbit && <lineLoop geometry={path}><lineBasicMaterial vertexColors transparent blending={AdditiveBlending} depthWrite={false} /></lineLoop>}
      <group ref={ref} scale={r}>
        <group rotation={[0.35, -0.5, rad(orbit ? orbit.lean - 90 : 32)]}><Craft /></group>
      </group>
    </>
  )
}

function Moon({ viewBox, ...land }: Extract<Item, { k: 'moonland' }> & { viewBox: ViewBox }) {
  const eye = useContext(Eye)
  return <Moonland {...land} viewBox={viewBox} eye={eye} distance={EYE} />
}

function Mini({ r }: Extract<Item, { k: 'mini' }>) {
  const earth = useRef<Group>(null)
  const moon = useRef<Group>(null)
  const age = useRef(0)
  useFrame((_, dt) => {
    if (!STILL) age.current += Math.min(dt, 0.1)
    const [a, b] = [(-age.current / 12) * Math.PI * 2 + 0.6, (-age.current / 2.5) * Math.PI * 2]
    earth.current?.position.set(Math.cos(a) * r, Math.sin(a) * r, 0)
    moon.current?.position.set(Math.cos(b) * r * 0.21, Math.sin(b) * r * 0.21, 0)
  })
  return (
    <>
      <Sun k="sun" x={0} y={0} r={r * 0.27} detail={2} />
      <group ref={earth}>
        <Rock k="earth" x={0} y={0} r={r * 0.115} />
        <group ref={moon}><Rock k="moon" x={0} y={0} r={r * 0.04} detail={1} /></group>
      </group>
    </>
  )
}

function Draw({ item, viewBox }: { item: Item; viewBox: ViewBox }) {
  switch (item.k) {
    case 'sun': return <Sun {...item} />
    case 'star': return <Star {...item} />
    case 'planet':
    case 'moon':
    case 'earth': return <Rock {...item} />
    case 'ball': return <Ball {...item} />
    case 'gem': return <Gem {...item} />
    case 'stars': return <Stars {...item} />
    case 'stone': return <Stone {...item} />
    case 'palm': return <Palm {...item} />
    case 'ground': return <Ground {...item} viewBox={viewBox} />
    case 'rod': return <Rod {...item} />
    case 'shadow': return <Shadow {...item} />
    case 'meteor': return <Meteor {...item} />
    case 'box': return <Box {...item} />
    case 'wedge': return <Wedge {...item} />
    case 'disc': return <Disc {...item} />
    case 'land': return <Land {...item} />
    case 'galaxy': return <Galaxy {...item} />
    case 'blackhole': return <BlackHole {...item} />
    case 'cloud': return <Cloud {...item} />
    case 'burst': return <Burst {...item} />
    case 'pulsar': return <Pulsar {...item} />
    case 'drum': return <Drum {...item} />
    case 'cone': return <Cone {...item} />
    case 'flame': return <Flame {...item} />
    case 'person': return <Person {...item} />
    case 'taj': return <Taj {...item} />
    case 'moonland': return <Moon {...item} viewBox={viewBox} />
    case 'station': return <Station {...item} />
    case 'satellite': return <Satellite {...item} />
    case 'mini': return <Mini {...item} />
  }
}

type Props = { viewBox: ViewBox; items: Item[]; lift: number; onReady: (ready: boolean) => void }

export default function Scene({ viewBox, items, lift, onReady }: Props) {
  const eye = useMemo(() => ({ x: viewBox[0] + viewBox[2] / 2, y: -(viewBox[1] + viewBox[3] / 2) + lift }), [viewBox, lift])
  return (
    <Canvas
      flat
      frameloop={STILL ? 'demand' : 'always'}
      dpr={[1, 2]}
      // Keep our own projection when the window changes size or goes full screen.
      camera={{ manual: true }}
      // Slides are shrunk with a CSS transform; measure the canvas before that.
      resize={{ offsetSize: true, scroll: false }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', () => onReady(false))
        gl.domElement.addEventListener('webglcontextrestored', () => onReady(true))
        onReady(true)
      }}
    >
      <Eye.Provider value={eye}>
        <Camera viewBox={viewBox} lift={lift} />
        <ambientLight intensity={1.1} />
        <directionalLight position={[-500, 700, 800]} intensity={2.4} />
        <directionalLight position={[700, 100, 300]} intensity={0.5} color="#8fa8ff" />
        {items.map((item, i) => <Draw key={`${item.k}${i}`} item={item} viewBox={viewBox} />)}
      </Eye.Provider>
    </Canvas>
  )
}
