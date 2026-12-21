import { Canvas, createPortal, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Color, HalfFloatType, LinearMipmapLinearFilter, Object3D, OrthographicCamera, Scene, Vector2, WebGLRenderTarget, type InstancedMesh, type ShaderMaterialParameters } from 'three'
import { galaxyShape } from '../../components/lowpoly/galaxy'
import { GasMaterial } from '../../components/lowpoly/SunMaterial'
import { GALAXIES, H, REACH, SKY, STARS, W, type FieldGalaxy } from './field'

const RAD = Math.PI / 180
/** Pixels in the hidden picture of the sky for each unit of the slide. */
const SHARP = 3

const VERTEX = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }'
const FRAGMENT = `
uniform sampler2D uSky; uniform vec3 uDark; uniform vec2 uLens; uniform float uRing;
varying vec2 vUv;
const vec2 SIZE = vec2(${W}.0, ${H}.0);
void main() {
  vec2 seen = vec2(vUv.x, 1.0 - vUv.y) * SIZE;
  // Point-mass lens equation: β = θ − θE² θ / |θ|²
  vec2 d = seen - uLens;
  vec2 real = seen - d * uRing * uRing / (dot(d, d) + 0.01);
  vec2 at = (real / SIZE - 0.5) / ${REACH.toFixed(2)} + 0.5;
  vec3 light = texture2D(uSky, vec2(at.x, 1.0 - at.y)).rgb;
  // Past the edge of the made-up sky there is only darkness
  vec2 edge = smoothstep(0.5, 0.47, abs(at - 0.5));
  gl_FragColor = vec4(mix(uDark, light, edge.x * edge.y), 1.0);
  #include <colorspace_fragment>
}`

function Galaxy({ g, i }: { g: FieldGalaxy; i: number }) {
  const { gas, solid } = galaxyShape(g.type)
  return (
    <group position={[g.x, -g.y, -i * 50]} rotation={[0, 0, g.roll * RAD]} scale={g.r}>
      <group rotation={[g.pitch * RAD, g.turn * RAD, 0]}>
        <mesh geometry={solid}><meshBasicMaterial vertexColors /></mesh>
        <mesh geometry={gas}><GasMaterial strength={0.4} /></mesh>
      </group>
    </group>
  )
}

function Stars() {
  const ref = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    const spot = new Object3D()
    const tint = new Color()
    STARS.forEach((s, i) => {
      spot.position.set(s.x, -s.y, -7000)
      spot.scale.setScalar(s.r)
      spot.updateMatrix()
      ref.current!.setMatrixAt(i, spot.matrix)
      ref.current!.setColorAt(i, tint.set(s.tint))
    })
  }, [])
  return <instancedMesh ref={ref} args={[undefined, undefined, STARS.length]} frustumCulled={false}><octahedronGeometry /><meshBasicMaterial /></instancedMesh>
}

/** The sky is drawn once into a hidden picture; then only the bending of its light is worked out again. */
function Bent({ lens, ring }: { lens: { x: number; y: number }; ring: number }) {
  const { gl, invalidate } = useThree()
  const drawn = useRef(false)
  const sky = useMemo(() => {
    const scene = new Scene()
    scene.background = new Color(SKY)
    const [w, h] = [(W * REACH) / 2, (H * REACH) / 2]
    const camera = new OrthographicCamera(-w, w, h, -h, 1, 30000)
    camera.position.set(W / 2, -H / 2, 20000)
    return { scene, camera }
  }, [])
  const target = useMemo(() => new WebGLRenderTarget(W * REACH * SHARP, H * REACH * SHARP, { samples: 4, type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter }), [])
  const args = useMemo<[ShaderMaterialParameters]>(
    () => [{ uniforms: { uSky: { value: target.texture }, uDark: { value: new Color(SKY) }, uLens: { value: new Vector2() }, uRing: { value: 0 } }, vertexShader: VERTEX, fragmentShader: FRAGMENT, depthTest: false }],
    [target],
  )
  useEffect(() => {
    const again = () => {
      drawn.current = false
      invalidate()
    }
    const canvas = gl.domElement
    canvas.addEventListener('webglcontextrestored', again)
    again()
    return () => {
      canvas.removeEventListener('webglcontextrestored', again)
      target.dispose()
    }
  }, [gl, invalidate, target])
  useFrame(({ gl, scene, camera }) => {
    if (!drawn.current) {
      sky.camera.updateMatrixWorld()
      gl.setRenderTarget(target)
      gl.render(sky.scene, sky.camera)
      gl.setRenderTarget(null)
      drawn.current = true
    }
    gl.render(scene, camera)
  }, 1)
  return (
    <>
      {createPortal(<><Stars />{GALAXIES.map((g, i) => <Galaxy key={i} g={g} i={i} />)}</>, sky.scene)}
      <mesh frustumCulled={false}><planeGeometry args={[2, 2]} /><shaderMaterial args={args} uniforms-uLens-value={[lens.x, lens.y]} uniforms-uRing-value={ring} /></mesh>
    </>
  )
}

/** Low-poly galaxies seen through a gravitational lens. `ring` is the Einstein radius; 0 turns the lens off. */
export default function LensScene({ onReady, ...lens }: { lens: { x: number; y: number }; ring: number; onReady: (ready: boolean) => void }) {
  return (
    <Canvas
      flat
      frameloop="demand"
      dpr={[1, 2]}
      resize={{ offsetSize: true, scroll: false }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', () => onReady(false))
        gl.domElement.addEventListener('webglcontextrestored', () => onReady(true))
        onReady(true)
      }}
    >
      <Bent {...lens} />
    </Canvas>
  )
}
