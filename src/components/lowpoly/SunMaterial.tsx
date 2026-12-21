import { useMemo } from 'react'
import { Color, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, OneMinusSrcColorFactor, Vector3, type ShaderMaterialParameters } from 'three'

const VERTEX = `
varying vec3 vTone; varying vec3 vAt; varying float vFacing;
void main() {
  vTone = color;
  vec4 at = modelMatrix * vec4(position, 1.0);
  vAt = at.xyz;
  // Undo any flattening, so the edge is found correctly on very large Suns too
  mat3 m = mat3(modelMatrix);
  vec3 size = vec3(length(vec3(m[0][0], m[1][0], m[2][0])), length(vec3(m[0][1], m[1][1], m[2][1])), length(vec3(m[0][2], m[1][2], m[2][2])));
  vFacing = dot(normalize(m * position / size), normalize((cameraPosition - modelMatrix[3].xyz) / size));
  gl_Position = projectionMatrix * viewMatrix * at;
}`
/** The Sun makes its own light. Its edge looks darker and redder, as on the real Sun. */
const FRAGMENT = `
varying vec3 vTone; varying vec3 vAt; varying float vFacing;
void main() {
  vec3 face = normalize(cross(dFdx(vAt), dFdy(vAt)));
  float facet = 0.95 + 0.1 * dot(face, normalize(vec3(-0.4, 0.6, 0.7)));
  float edge = pow(1.0 - clamp(vFacing, 0.0, 1.0), 1.05);
  gl_FragColor = vec4(vTone * facet * mix(vec3(1.0), vec3(0.88, 0.42, 0.26), edge), 1.0);
  #include <colorspace_fragment>
}`

export function SunMaterial() {
  const args = useMemo<[ShaderMaterialParameters]>(() => [{ vertexShader: VERTEX, fragmentShader: FRAGMENT, vertexColors: true }], [])
  return <shaderMaterial args={args} />
}

/** Like the Sun's, for a star of any colour: sinking gas is dimmer and redder, rising gas brighter and whiter. */
const STAR_FRAGMENT = `
uniform vec3 uColor; uniform vec3 uEdge;
varying vec3 vTone; varying vec3 vAt; varying float vFacing;
void main() {
  vec3 face = normalize(cross(dFdx(vAt), dFdy(vAt)));
  float facet = 0.95 + 0.1 * dot(face, normalize(vec3(-0.4, 0.6, 0.7)));
  float cool = smoothstep(0.0, 0.35, uColor.r - uColor.b);
  vec3 low = uColor * mix(vec3(0.68, 0.8, 0.95), vec3(0.62, 0.4, 0.32), cool);
  vec3 high = mix(uColor, mix(vec3(1.0), vec3(1.0, 0.68, 0.3), cool), 0.45);
  vec3 tone = vTone.r < 0.5 ? mix(low, uColor, vTone.r * 2.0) : mix(uColor, high, vTone.r * 2.0 - 1.0);
  tone *= mix(vec3(1.0), vec3(0.5, 0.36, 0.32), vTone.g);
  float edge = pow(1.0 - clamp(vFacing, 0.0, 1.0), 1.3);
  gl_FragColor = vec4(tone * facet * mix(vec3(1.0), uEdge, edge), 1.0);
  #include <colorspace_fragment>
}`

export function StarMaterial({ color, edge }: { color: string; edge: readonly [number, number, number] }) {
  const args = useMemo<[ShaderMaterialParameters]>(
    () => [{ uniforms: { uColor: { value: new Color() }, uEdge: { value: new Vector3() } }, vertexShader: VERTEX, fragmentShader: STAR_FRAGMENT, vertexColors: true }],
    [],
  )
  return <shaderMaterial args={args} uniforms-uColor-value={color} uniforms-uEdge-value={[...edge]} />
}

const HALO_FRAGMENT = `
uniform vec3 uColor; uniform float uInner;
varying vec2 vUv;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float fade = clamp((1.0 - d) / (1.0 - uInner), 0.0, 1.0);
  gl_FragColor = vec4(uColor, fade * fade * 0.6);
  #include <colorspace_fragment>
}`

/** Soft light around a star, on a flat square. `inner` is where the star ends, from 0 to 1. */
export function HaloMaterial({ color, inner }: { color: string; inner: number }) {
  const args = useMemo<[ShaderMaterialParameters]>(
    () => [{ uniforms: { uColor: { value: new Color() }, uInner: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: HALO_FRAGMENT, transparent: true, depthWrite: false }],
    [],
  )
  return <shaderMaterial args={args} uniforms-uColor-value={color} uniforms-uInner-value={inner} />
}

const GAS_VERTEX = `
varying vec3 vTone; varying float vFacing;
void main() {
  vTone = color;
  vec4 at = modelMatrix * vec4(position, 1.0);
  // Dividing by the squared size keeps faces pointing the right way when a body has been flattened
  mat3 m = mat3(modelMatrix);
  vec3 size = vec3(length(vec3(m[0][0], m[1][0], m[2][0])), length(vec3(m[0][1], m[1][1], m[2][1])), length(vec3(m[0][2], m[1][2], m[2][2])));
  vFacing = dot(normalize(m * normal / (size * size)), normalize(cameraPosition - at.xyz));
  gl_Position = projectionMatrix * viewMatrix * at;
}`
const GAS_FRAGMENT = `
uniform float uStrength;
varying vec3 vTone; varying float vFacing;
void main() {
  float thick = clamp(vFacing, 0.0, 1.0);
  float glow = thick * sqrt(thick) * uStrength;
  gl_FragColor = vec4(vTone, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * glow, glow);
}`

/** Glowing gas: faces fade towards the edge of each lump, and overlapping lumps add their light (a "screen" blend, so colours do not burn out). */
export function GasMaterial({ strength }: { strength: number }) {
  const args = useMemo<[ShaderMaterialParameters]>(
    () => [{ uniforms: { uStrength: { value: 0 } }, vertexShader: GAS_VERTEX, fragmentShader: GAS_FRAGMENT, vertexColors: true, transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcColorFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor }],
    [],
  )
  return <shaderMaterial args={args} uniforms-uStrength-value={strength} />
}
