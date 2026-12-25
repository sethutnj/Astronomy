/** Outline of a small early Chola shrine: base, walls, stepped tower, dome and finial. `h` is its height. */
export function Vimana({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${h / 100})`}
      fill="#0d0a18"
      d="M-34 1V-5H-31V-9H-28V-34H-32V-38H-29V-41H-26V-45H-22V-52H-25V-55H-21V-61H-16V-66H-19V-69H-15V-73H-12C-17 -79 -13 -88 -5 -91L-2 -94L-1.5 -98L0 -101L1.5 -98L2 -94L5 -91C13 -88 17 -79 12 -73H15V-69H19V-66H16V-61H21V-55H25V-52H22V-45H26V-41H29V-38H32V-34H28V-30H62V-34H66V-28H63V-9H66V-5H69V1Z"
    />
  )
}
