import { useLang } from '../../hooks/useLang'
import { Line, OrbitControls, Stars } from '@react-three/drei'
import { Canvas, events as defaultEvents, useFrame, type EventManager, type RootState } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, DoubleSide, type Group } from 'three'
import { planetGeometry, POSE } from '../../components/lowpoly/planets'
import { sunGeometry } from '../../components/lowpoly/sun'
import { SunMaterial } from '../../components/lowpoly/SunMaterial'
import { Label3D } from './Label3D'

/**
 * Pointer handling that still works when the slide is shrunk to fit the screen (a CSS
 * transform): positions come from the canvas's on-screen rectangle, not offsetX/offsetY.
 */
const scaledEvents = (store: Parameters<typeof defaultEvents>[0]): EventManager<HTMLElement> => ({
  ...defaultEvents(store),
  compute(event: MouseEvent, state: RootState) {
    const rect = state.gl.domElement.getBoundingClientRect()
    state.pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
    state.raycaster.setFromCamera(state.pointer, state.camera)
  },
})
import { PLANETS, type Planet } from './planets'

/** Squeezed distances and sizes so every planet fits on screen. Not to scale! */
const orbitRadius = (au: number) => 4.5 + 10 * Math.sqrt(au)
const bodyRadius = (km: number) => 0.35 + 0.4 * Math.sqrt(km / 6371)

type SceneProps = {
  /** Simulated Earth days per real second */
  speed: number
  selected: string | null
  onSelect: (id: string | null) => void
  showLabels: boolean
  showOrbits: boolean
}

function OrbitPath({ radius, highlight }: { radius: number; highlight: boolean }) {
  const points = useMemo(
    () =>
      Array.from({ length: 129 }, (_, i) => {
        const a = (i / 128) * Math.PI * 2
        return [Math.cos(a) * radius, 0, Math.sin(a) * radius] as [number, number, number]
      }),
    [radius],
  )
  return <Line points={points} color={highlight ? '#ffffff' : '#3b4377'} lineWidth={highlight ? 1.6 : 1} transparent opacity={highlight ? 0.9 : 0.6} />
}

function PlanetBody({ planet, name, index, speed, selected, onSelect, showLabels }: { planet: Planet; name: string; index: number } & Omit<SceneProps, 'showOrbits'>) {
  const group = useRef<Group>(null)
  const spin = useRef<Group>(null)
  const angle = useRef(index * 1.7)
  const dist = orbitRadius(planet.au)
  const r = bodyRadius(planet.radiusKm)
  const halo = r * (planet.rings ? 2.4 : 1.6)
  const isSelected = selected === planet.id
  const pose = POSE[planet.id]
  const surface = useMemo(() => planetGeometry(planet.id, 2), [planet])
  useEffect(() => () => surface.dispose(), [surface])

  useFrame((_, dt) => {
    angle.current += ((dt * speed) / planet.periodDays) * Math.PI * 2
    group.current?.position.set(Math.cos(angle.current) * dist, 0, -Math.sin(angle.current) * dist)
    if (spin.current) spin.current.rotation.y += dt * pose.speed * 1.2
  })

  return (
    <group ref={group}>
      <group rotation={[0, 0, (pose.tilt * Math.PI) / 180]}>
      <group ref={spin}>
        <mesh
          scale={r}
          onClick={(e) => {
            e.stopPropagation()
            onSelect(isSelected ? null : planet.id)
          }}
          onPointerOver={() => (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = '')}
        >
          <primitive object={surface} attach="geometry" />
          <meshStandardMaterial vertexColors flatShading roughness={0.85} emissive={planet.color} emissiveIntensity={isSelected ? 0.35 : 0.06} />
        </mesh>
      </group>
      </group>
      {isSelected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[halo + 0.3, halo + 0.45, 48]} />
          <meshBasicMaterial color="#ffffff" side={DoubleSide} />
        </mesh>
      )}
      {(showLabels || isSelected) && <Label3D text={name} position={[0, r + 1.9, 0]} highlight={isSelected} />}
    </group>
  )
}

function Sun() {
  const surface = useMemo(() => sunGeometry(2), [])
  useEffect(() => () => surface.dispose(), [surface])
  return (
    <group>
      <mesh scale={3.6} onClick={(e) => e.stopPropagation()}>
        <primitive object={surface} attach="geometry" />
        <SunMaterial />
      </mesh>
      <mesh>
        <sphereGeometry args={[5, 32, 32]} />
        <meshBasicMaterial color="#ff9a2e" transparent opacity={0.18} blending={AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[7, 32, 32]} />
        <meshBasicMaterial color="#ff7a1a" transparent opacity={0.07} blending={AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  )
}

export default function OrreryScene(props: SceneProps) {
  const { t } = useLang()
  return (
    <Canvas events={scaledEvents} resize={{ offsetSize: true, scroll: false }} camera={{ position: [0, 50, 70], fov: 50 }} dpr={[1, 2]} onPointerMissed={() => props.onSelect(null)}>
      <ambientLight intensity={0.12} />
      <pointLight position={[0, 0, 0]} intensity={3} decay={0} />
      <Stars radius={150} depth={60} count={2500} factor={4} fade speed={0.5} />
      <Sun />
      {props.showOrbits && PLANETS.map((p) => <OrbitPath key={p.id} radius={orbitRadius(p.au)} highlight={props.selected === p.id} />)}
      {PLANETS.map((p, i) => (
        <PlanetBody key={p.id} planet={p} name={t(...p.name)} index={i} {...props} />
      ))}
      <OrbitControls enablePan={false} minDistance={15} maxDistance={160} />
    </Canvas>
  )
}
