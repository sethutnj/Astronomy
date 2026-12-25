import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { CanvasTexture, CatmullRomCurve3, DoubleSide, PlaneGeometry, SRGBColorSpace, Vector3, type Group } from 'three'
import type { Item, OnMoon, ViewBox } from './items'
import { makeMoonland } from './moonland'

/** With "reduce motion" set, the rover and the orbiter stay where they are. */
const STILL = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const FOIL = <meshStandardMaterial color="#e2a93c" flatShading roughness={0.5} emissive="#e2a93c" emissiveIntensity={0.18} />
const DARK_FOIL = <meshStandardMaterial color="#b97d28" flatShading roughness={0.6} emissive="#b97d28" emissiveIntensity={0.12} />
const STEEL = <meshStandardMaterial color="#e6e9f2" flatShading roughness={0.7} />
const GREY = <meshStandardMaterial color="#8d93a8" flatShading roughness={0.8} />
const PANEL = <meshStandardMaterial color="#2f62c4" flatShading roughness={0.4} emissive="#2a5bd0" emissiveIntensity={0.3} />

type P3 = readonly [number, number, number]
/** A strut joining two points. */
function Strut({ from, to, r }: { from: P3; to: P3; r: number }) {
  const [dx, dy, dz] = [to[0] - from[0], to[1] - from[1], to[2] - from[2]]
  const flat = Math.hypot(dx, dz)
  return (
    <group position={[(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2]} rotation={[0, Math.atan2(dx, dz), 0]}>
      <mesh rotation={[Math.atan2(flat, dy), 0, 0]}><cylinderGeometry args={[r, r, Math.hypot(flat, dy), 6]} />{STEEL}</mesh>
    </group>
  )
}

/** The national flag, 3 by 2, with the 24 spokes of the Ashoka Chakra. */
function flagTexture() {
  const [w, h] = [768, 512]
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d')!
  ;['#ff671f', '#ffffff', '#046a38'].forEach((color, i) => { c.fillStyle = color; c.fillRect(0, (i * h) / 3, w, h / 3 + 1) })
  const r = 74
  c.translate(w / 2, h / 2)
  c.strokeStyle = c.fillStyle = '#06038d'
  c.lineWidth = 9
  c.beginPath(); c.arc(0, 0, r - 4, 0, Math.PI * 2); c.stroke()
  c.beginPath(); c.arc(0, 0, 13, 0, Math.PI * 2); c.fill()
  c.lineWidth = 4
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (r - 6), Math.sin(a) * (r - 6)); c.stroke()
  }
  const t = new CanvasTexture(canvas)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 8
  return t
}

const CLOTH = { w: 0.63, h: 0.42 }
/** Cloth with still folds: there is no air on the Moon, so nothing flutters. A rod along the top holds it out. */
function clothGeometry() {
  const g = new PlaneGeometry(CLOTH.w, CLOTH.h, 9, 3)
  const p = g.getAttribute('position')
  for (let i = 0; i < p.count; i++) {
    const [u, v] = [p.getX(i) / CLOTH.w + 0.5, 0.5 - p.getY(i) / CLOTH.h]
    p.setZ(i, Math.sin(u * 13 + v * 1.4) * 0.022 * (0.35 + v * 0.8))
  }
  return g
}

/** The Indian flag at the top of its pole. One unit tall, standing on 0. */
function Flag() {
  const cloth = useMemo(() => clothGeometry(), [])
  const map = useMemo(() => flagTexture(), [])
  useEffect(() => () => { cloth.dispose(); map.dispose() }, [cloth, map])
  return (
    <>
      <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.011, 0.014, 1, 6]} />{STEEL}</mesh>
      <mesh position={[0, 1.012, 0]}><icosahedronGeometry args={[0.024, 0]} />{FOIL}</mesh>
      <mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.035, 0.07, 0.05, 6]} />{GREY}</mesh>
      <group position={[0, 0.965, 0]}>
        <mesh position={[CLOTH.w / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.007, 0.007, CLOTH.w, 5]} />{STEEL}</mesh>
        <mesh geometry={cloth} position={[CLOTH.w / 2 + 0.01, -CLOTH.h / 2 - 0.004, 0]}>
          <meshStandardMaterial map={map} emissiveMap={map} emissive="#ffffff" emissiveIntensity={0.25} flatShading roughness={0.9} side={DoubleSide} />
        </mesh>
      </group>
    </>
  )
}

/** How the lander is turned, and where its ramp meets the ground, in lander sizes. */
const HEADING = -0.5
const RAMP = { x: Math.sin(HEADING), z: Math.cos(HEADING), top: 0.33, foot: 1.12 }
const RAMP_FALL = Math.atan2(0.26, RAMP.foot - RAMP.top)

/** A lander like Chandrayaan-3's Vikram: a foil box with solar panels on four braced legs, and a ramp down for the rover. */
function Lander() {
  return (
    <group rotation={[0.1, HEADING, 0]}>
      <mesh position={[0, 0.55, 0]}><boxGeometry args={[0.78, 0.4, 0.66]} />{FOIL}</mesh>
      <mesh position={[0, 0.31, 0]}><cylinderGeometry args={[0.44, 0.3, 0.09, 4, 1, false, Math.PI / 4]} />{DARK_FOIL}</mesh>
      <mesh position={[0, 0.775, 0]}><boxGeometry args={[0.84, 0.05, 0.72]} />{STEEL}</mesh>
      {/* Solar panels on the walls */}
      {[-0.27, 0.27].map((x) => <mesh key={x} position={[x, 0.56, 0.345]}><boxGeometry args={[0.18, 0.3, 0.025]} />{PANEL}</mesh>)}
      {/* The open door, and the ramp the rover rolled down */}
      <mesh position={[0, 0.54, 0.333]}><boxGeometry args={[0.31, 0.34, 0.01]} /><meshBasicMaterial color="#17130f" /></mesh>
      <group position={[0, 0.235, (RAMP.top + RAMP.foot) / 2]} rotation={[RAMP_FALL, 0, 0]}>
        <mesh><boxGeometry args={[0.32, 0.018, 0.83]} />{GREY}</mesh>
        {[-0.165, 0.165].map((x) => <mesh key={x} position={[x, 0.02, 0]}><boxGeometry args={[0.025, 0.05, 0.83]} />{STEEL}</mesh>)}
        {[-0.3, -0.18, -0.06, 0.06, 0.18, 0.3].map((z) => <mesh key={z} position={[0, 0.014, z]}><boxGeometry args={[0.3, 0.016, 0.02]} />{STEEL}</mesh>)}
      </group>
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.405, 0.56, 0]}><boxGeometry args={[0.025, 0.3, 0.54]} />{PANEL}</mesh>)}
      {/* On the deck: dish, instrument box and aerial */}
      <mesh position={[-0.2, 0.9, 0.05]} rotation={[0.5, 0, 0.45]}><coneGeometry args={[0.15, 0.1, 8, 1, true]} /><meshStandardMaterial color="#e6e9f2" flatShading side={DoubleSide} /></mesh>
      <mesh position={[0.18, 0.85, -0.05]}><boxGeometry args={[0.2, 0.12, 0.2]} />{DARK_FOIL}</mesh>
      <mesh position={[0.3, 0.98, 0.1]}><cylinderGeometry args={[0.01, 0.01, 0.36, 4]} />{STEEL}</mesh>
      {/* Engines */}
      {[-0.17, 0.17].map((x) => <mesh key={x} position={[x, 0.22, 0]}><coneGeometry args={[0.09, 0.14, 7]} />{GREY}</mesh>)}
      {/* Legs */}
      {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sz]) => (
        <group key={`${sx}${sz}`}>
          <Strut from={[sx * 0.36, 0.62, sz * 0.3]} to={[sx * 0.58, 0.04, sz * 0.48]} r={0.026} />
          <Strut from={[sx * 0.2, 0.34, sz * 0.18]} to={[sx * 0.53, 0.16, sz * 0.44]} r={0.016} />
          <mesh position={[sx * 0.58, 0.02, sz * 0.48]}><cylinderGeometry args={[0.07, 0.095, 0.045, 7]} />{GREY}</mesh>
        </group>
      ))}
    </group>
  )
}

const AXLES = [-0.34, 0, 0.34]
/** A six-wheeled rover like Pragyan, one unit long and facing right. `spin` is how fast its wheels turn. */
function Rover({ spin }: { spin: number }) {
  const wheels = useRef<(Group | null)[]>([])
  useFrame((_, dt) => {
    if (!STILL) for (const w of wheels.current) if (w) w.rotation.z -= Math.min(dt, 0.05) * spin
  })
  return (
    <>
      <mesh position={[0, 0.4, 0]}><boxGeometry args={[0.74, 0.2, 0.46]} />{FOIL}</mesh>
      <mesh position={[0, 0.51, 0]}><boxGeometry args={[0.78, 0.03, 0.5]} />{STEEL}</mesh>
      {/* Solar panel standing open along the far side */}
      <mesh position={[-0.02, 0.74, -0.27]} rotation={[-0.25, 0, 0]}><boxGeometry args={[0.72, 0.46, 0.03]} />{PANEL}</mesh>
      {/* Two camera eyes on a short mast */}
      <mesh position={[0.32, 0.63, 0.1]}><cylinderGeometry args={[0.018, 0.018, 0.24, 5]} />{STEEL}</mesh>
      <mesh position={[0.33, 0.77, 0.1]}><boxGeometry args={[0.1, 0.09, 0.24]} />{STEEL}</mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[0, 0.27, side * 0.27]}><boxGeometry args={[0.7, 0.05, 0.04]} />{GREY}</mesh>
          {AXLES.map((x, i) => (
            <group key={x} position={[x, 0.14, side * 0.34]} ref={(g) => { wheels.current[i + (side > 0 ? 3 : 0)] = g }}>
              <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.14, 0.14, 0.11, 9]} />{GREY}</mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.055, 0.055, 0.13, 5]} />{FOIL}</mesh>
            </group>
          ))}
        </group>
      ))}
    </>
  )
}

/** An orbiter like Chandrayaan-2's, about one unit long: a foil box with a solar wing on one side and a dish. */
function Orbiter() {
  return (
    <group rotation={[0.35, -0.45, 0.12]}>
      <mesh position={[-0.28, 0, 0]}><boxGeometry args={[0.26, 0.3, 0.26]} />{FOIL}</mesh>
      <mesh position={[-0.05, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 0.22, 5]} />{STEEL}</mesh>
      {[0.17, 0.44].map((x) => <mesh key={x} position={[x, 0, 0]}><boxGeometry args={[0.25, 0.3, 0.02]} />{PANEL}</mesh>)}
      <mesh position={[-0.32, -0.22, 0.05]} rotation={[0.3, 0, 0]}><coneGeometry args={[0.12, 0.1, 9, 1, true]} /><meshStandardMaterial color="#e6e9f2" flatShading side={DoubleSide} /></mesh>
    </group>
  )
}

const Shadow = ({ wide }: { wide: number }) => (
  <mesh position={[wide * 0.3, 0.03, -0.05]} rotation={[-Math.PI / 2, 0, 0]} scale={[wide, wide * 0.6, 1]}>
    <circleGeometry args={[0.6, 24]} />
    <meshBasicMaterial color="#0c0c10" transparent opacity={0.6} depthWrite={false} />
  </mesh>
)

type Land = Omit<Extract<Item, { k: 'moonland' }>, 'k'> & { viewBox: ViewBox; eye: { x: number; y: number }; distance: number }

/** The Moon's surface with a flag and a lander standing on it, a rover that keeps driving round them, and an orbiter passing over. */
export function Moonland({ skyline, craters, flag, lander, rover, boulders, clear, orbiter, viewBox, eye, distance }: Land) {
  const { land, ground, curve, tracks, first, stones, length } = useMemo(() => {
    const land = makeMoonland({ width: viewBox[2], skyline, foot: viewBox[1] + viewBox[3] + 14, eye, distance, craters, keep: [...rover.path, [flag.x, flag.y], [lander.x, lander.y]] })
    const curve = land.route(rover.path)
    const size = rover.size * land.scale(rover.path[0][1])
    // The rover's first drive: down the ramp, straight on a little, then curving into its loop
    const big = lander.size * land.scale(lander.y)
    const home = land.spot(lander.x, lander.y)
    const out = (d: number) => new Vector3(home.x + RAMP.x * big * d, 0, home.z + RAMP.z * big * d)
    const loop = curve.getSpacedPoints(160).slice(0, -1)
    const near = loop.reduce((best, p, i) => (p.distanceTo(out(3)) < loop[best].distanceTo(out(3)) ? i : best), 0)
    const drive = new CatmullRomCurve3([out(RAMP.foot - 0.05), out(1.7), ...[9, 12, 15].map((n) => loop[(near + n) % loop.length])], false, 'centripetal')
    const avoid = [...loop, ...drive.getSpacedPoints(30)].map((p) => ({ x: p.x, z: p.z, r: size * 0.62 }))
    const pole = land.spot(flag.x, flag.y)
    avoid.push({ ...home, r: big * 1.15 }, { ...pole, r: flag.size * land.scale(flag.y) * 0.2 })
    return {
      land, ground: land.surface(), curve, length: curve.getLength() / size,
      tracks: land.tracks(curve, size * 0.68, size * 0.1),
      first: land.tracks(drive, size * 0.68, size * 0.1),
      stones: land.rocks(boulders, avoid, clear),
    }
  }, [viewBox, skyline, eye, distance, craters, flag, lander, rover, boulders, clear])
  useEffect(() => () => { for (const g of [ground, tracks, first, stones.rocks, stones.shadows]) g.dispose() }, [ground, tracks, first, stones])

  const stand = ({ x, y, size }: OnMoon, wide: number, model: ReactNode) => {
    const p = land.spot(x, y)
    return <group position={[p.x, land.height(p.x, p.z), p.z]} scale={size * land.scale(y)}><Shadow wide={wide} />{model}</group>
  }

  const body = useRef<Group>(null)
  const turn = useRef<Group>(null)
  const way = useRef(0)
  const [at, ahead] = useMemo(() => [new Vector3(), new Vector3()], [])
  const size = rover.size * land.scale(rover.path[0][1])
  useFrame((_, dt) => {
    if (!body.current || !turn.current) return
    if (!STILL) way.current = (way.current + Math.min(dt, 0.05) / rover.seconds) % 1
    curve.getPointAt(way.current, at)
    curve.getTangentAt(way.current, ahead)
    // Rides on its front and back wheels, so it tips gently over the swells
    const [front, back] = [0.34, -0.34].map((d) => land.height(at.x + ahead.x * d * size, at.z + ahead.z * d * size))
    body.current.position.set(at.x, (front + back) / 2, at.z)
    turn.current.rotation.set(0, Math.atan2(-ahead.z, ahead.x), Math.atan2(front - back, 0.68 * size), 'YXZ')
  })

  const craft = useRef<Group>(null)
  const orbit = useRef(STILL ? 0.45 : 0.3)
  // Beyond everything standing on the ground
  const far = land.scale(flag.y) * 1.3
  useFrame((_, dt) => {
    if (!STILL) orbit.current = (orbit.current + Math.min(dt, 0.05) / orbiter.seconds) % 1
    const u = orbit.current
    craft.current?.position.set(...land.sky(-orbiter.size + u * (viewBox[2] + orbiter.size * 2), orbiter.y - Math.sin(u * Math.PI) * 14, far))
  })

  return (
    <group position={[0, land.base, 0]}>
      <group ref={craft} scale={orbiter.size * far}><Orbiter /></group>
      <mesh geometry={ground}><meshBasicMaterial vertexColors /></mesh>
      <mesh geometry={tracks}><meshBasicMaterial color="#1c1c22" transparent opacity={0.32} depthWrite={false} side={DoubleSide} /></mesh>
      <mesh geometry={first}><meshBasicMaterial color="#1c1c22" transparent opacity={0.32} depthWrite={false} side={DoubleSide} /></mesh>
      <mesh geometry={stones.shadows}><meshBasicMaterial color="#0c0c10" transparent opacity={0.5} depthWrite={false} side={DoubleSide} /></mesh>
      <mesh geometry={stones.rocks}><meshBasicMaterial vertexColors /></mesh>
      {stand(flag, 0.35, <Flag />)}
      {stand(lander, 1.25, <Lander />)}
      <group ref={body} scale={size}>
        <Shadow wide={1.05} />
        <group ref={turn}><Rover spin={length / rover.seconds / 0.14} /></group>
      </group>
    </group>
  )
}
