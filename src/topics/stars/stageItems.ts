import type { Item } from '../../components/lowpoly/items'
import type { StageKind } from './StageArt'

/** The 3D objects for a stage in a star's life, in the same 200×200 box as StageArt. */
export function stageItems(kind: StageKind, color = '#ffd27a', size = 1): Item[] {
  const at = { x: 100, y: 100 }
  switch (kind) {
    case 'nebula':
      return [{ k: 'cloud', type: 'birth', ...at, r: 90 }]
    case 'protostar':
      return [{ k: 'cloud', type: 'cocoon', ...at, r: 90 }, { k: 'star', type: 'dwarf', ...at, r: 22, color: '#ff9a3c', halo: 66, detail: 2 }]
    case 'star':
    case 'giant': {
      const r = kind === 'giant' ? Math.min(80, 27 * size) : 30 * size
      // Main-sequence stars: small ones are red dwarfs, the big one is hot and blue
      const type = kind === 'giant' ? 'giant' : size < 1 ? 'dwarf' : size > 1.4 ? 'hot' : 'sunlike'
      return [{ k: 'star', type, ...at, r, color, halo: Math.min(99, r * (type === 'hot' ? 2 : 1.6)), detail: 2 }]
    }
    case 'planetary-nebula':
      return [{ k: 'cloud', type: 'ring', ...at, r: 92 }, { k: 'star', type: 'compact', ...at, r: 6, z: 90, color: '#ffffff', halo: 24 }]
    case 'white-dwarf':
      return [{ k: 'star', type: 'compact', ...at, r: 11, color: '#e4edff', halo: 46 }]
    case 'supernova':
      return [{ k: 'burst', ...at, r: 88 }]
    case 'neutron-star':
      return [{ k: 'pulsar', ...at, r: 90 }]
    case 'black-hole':
      return [{ k: 'blackhole', ...at, r: 37 }]
  }
}
