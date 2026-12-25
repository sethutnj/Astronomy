import type { GalaxyKind } from './galaxy'
import type { PlanetId } from './planets'
import type { StarType } from './stars'

/** Everything in a scene uses the same x, y units as the SVG drawn on top of it (y grows downwards). */
export type Pt = readonly [x: number, y: number]
/** x, y, width, height, like an SVG viewBox. */
export type ViewBox = readonly [number, number, number, number]

type At = {
  x: number
  y: number
  r: number
  /** Position in depth: positive is nearer the viewer. */
  z?: number
  /** Thickness limit for very large bodies, so they do not bulge through the camera. */
  depth?: number
}

/** How a round body is turned and lit. Angles are in degrees. */
type Body = At & {
  /** Fixed turn about its own axis. Left out, the body turns slowly by itself. */
  turn?: number
  /** Leans the axis left (positive) or right. */
  tilt?: number
  /** Tips the north pole towards the viewer: 90 looks straight down on it. */
  pitch?: number
  /** Direction to the Sun as right, up, towards the viewer. Gives a true day side and night side. */
  sun?: readonly [number, number, number]
  /** Brightness of the night side, 0 to 1. */
  night?: number
  /** Tints the whole body, e.g. red in a lunar eclipse. */
  tint?: string
  /** More detail makes more, smaller faces. */
  detail?: number
}

/** Something on the Moon's ground: where it stands on the picture (its depth follows from that) and how large it looks there. */
export type OnMoon = { x: number; y: number; size: number }

/** `a` and `b` are the half-length and half-width as seen, `lean` turns the ellipse anticlockwise in degrees. */
export type Orbit = { a: number; b: number; lean: number; seconds: number; start: number; depth: number; color: string }

export type Item =
  /** The Sun; or, when given a colour, a plain glowing ball. */
  | ({ k: 'sun'; color?: string; detail?: number } & At)
  /** Shows the side we see from Earth unless turned; it does not spin by itself. */
  | ({ k: 'moon' } & Body)
  | ({ k: 'earth' } & Body)
  /** A star other than the Sun. `halo` is how far its soft light reaches, in the same units as `r`. */
  | ({ k: 'star'; type: StarType; color: string; halo?: number; detail?: number } & At)
  /** A planet, standing at its real tilt and turning by itself. */
  | ({ k: 'planet'; id: PlanetId } & Body)
  | ({ k: 'ball'; color: string; glow?: boolean } & Body)
  | ({ k: 'gem'; color: string } & At)
  /** Many tiny stars, drawn together. */
  | { k: 'stars'; pts: readonly (readonly [x: number, y: number, r: number])[]; color: string; z?: number }
  | { k: 'stone'; x: number; y: number; h: number; lit: boolean }
  | { k: 'palm'; x: number; y: number; h: number; z?: number }
  /** Ground that meets the sky at `horizon` and passes under objects standing at `y`. */
  | { k: 'ground'; y: number; horizon: number; colors: readonly [string, string] }
  | { k: 'rod'; from: Pt; to: Pt; r: number; color: string; z?: number }
  /** A shadow lying on the ground at height `y`. */
  | { k: 'shadow'; x1: number; x2: number; y: number }
  | { k: 'meteor'; from: Pt; to: Pt; burning: boolean; fade: number }
  | { k: 'box'; x: number; y: number; w: number; h: number; color: string; z?: number }
  /** A wedge of a ring; degrees run clockwise from the top. */
  | { k: 'wedge'; r0: number; r1: number; a0: number; a1: number; color: string; raised?: boolean }
  | { k: 'disc'; r: number; color: string }
  | ({ k: 'blackhole' } & At)
  /** A galaxy, turning in its own plane. `pitch` 90 looks straight down on it, 0 is edge-on. */
  | ({ k: 'galaxy'; type: GalaxyKind; turn?: number; pitch?: number; tilt?: number } & At)
  /** A cloud of gas: `birth` is a star-forming nebula, `cocoon` the same without dust pillars, `ring` a planetary nebula. */
  | ({ k: 'cloud'; type: 'birth' | 'cocoon' | 'ring' } & At)
  /** An exploding star. */
  | ({ k: 'burst' } & At)
  /** A spinning neutron star with two beams. */
  | ({ k: 'pulsar' } & At)
  | { k: 'drum'; x: number; y: number; r: number; h: number; color: string }
  /** A cone standing on `y`; `snow` whitens the top. */
  | { k: 'cone'; x: number; y: number; r: number; h: number; color: string; z?: number; snow?: boolean }
  | { k: 'flame'; x: number; y: number; r: number; h: number }
  /** A person standing on `y`, jumping `jump` high for `air` seconds. */
  | { k: 'person'; x: number; y: number; h: number; color: string; jump?: number; air?: number; z?: number }
  | { k: 'taj'; x: number; y: number; h: number; z?: number }
  /** The Moon's surface from the skyline to the foot of the picture, with a flag, a lander and a rover driving round `path`.
   * Small rocks are scattered everywhere but `clear` (left, top, right, bottom); an orbiter crosses the sky at height `y`. */
  | { k: 'moonland'; skyline: number; craters: readonly (readonly [x: number, y: number, r: number])[]; flag: OnMoon; lander: OnMoon; rover: { size: number; seconds: number; path: readonly Pt[] }; boulders: readonly (readonly [x: number, y: number, r: number])[]; clear?: readonly [number, number, number, number]; orbiter: { y: number; size: number; seconds: number } }
  | { k: 'station'; x: number; y: number; r: number; angle: number; dim: boolean }
  /** A satellite. With an `orbit` it goes round (x, y) on a tilted ellipse, passing in front and then behind. */
  | { k: 'satellite'; x: number; y: number; r: number; orbit?: Orbit }
  /** The Sun with Earth and Moon going round, for the welcome slide. */
  | { k: 'mini'; r: number }
  | { k: 'land'; outline: readonly Pt[]; hills: readonly Pt[] }
