import { WORLD_BOUNDS } from '../world/MapData.js';

/**
 * Lightweight deterministic 2D collision system for static world AABBs
 * and dynamic AI vehicles, using multi-circle hull sampling for tractor and trailer.
 */
export class CollisionWorld {
  constructor() {
    this.staticBoxes = []; // { minX, maxX, minZ, maxZ, tag }
  }

  addBox(centerX, centerZ, width, depth, tag = 'building') {
    this.staticBoxes.push({
      minX: centerX - width / 2,
      maxX: centerX + width / 2,
      minZ: centerZ - depth / 2,
      maxZ: centerZ + depth / 2,
      tag
    });
  }

  /**
   * Resolve circle collision against world bounds and static AABB boxes.
   * Returns { hit, pushX, pushZ, tag }
   */
  resolveCircle(x, z, radius) {
    let pushX = 0;
    let pushZ = 0;
    let hit = false;
    let tag = null;

    // World bounds
    if (x - radius < WORLD_BOUNDS.minX) {
      pushX += WORLD_BOUNDS.minX - (x - radius);
      hit = true;
      tag = 'boundary';
    } else if (x + radius > WORLD_BOUNDS.maxX) {
      pushX += WORLD_BOUNDS.maxX - (x + radius);
      hit = true;
      tag = 'boundary';
    }
    if (z - radius < WORLD_BOUNDS.minZ) {
      pushZ += WORLD_BOUNDS.minZ - (z - radius);
      hit = true;
      tag = 'boundary';
    } else if (z + radius > WORLD_BOUNDS.maxZ) {
      pushZ += WORLD_BOUNDS.maxZ - (z + radius);
      hit = true;
      tag = 'boundary';
    }

    const cx = x + pushX;
    const cz = z + pushZ;

    for (const b of this.staticBoxes) {
      const closestX = Math.max(b.minX, Math.min(cx, b.maxX));
      const closestZ = Math.max(b.minZ, Math.min(cz, b.maxZ));
      const dx = cx - closestX;
      const dz = cz - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < radius * radius) {
        hit = true;
        tag = b.tag;
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const overlap = radius - dist;
          pushX += (dx / dist) * overlap;
          pushZ += (dz / dist) * overlap;
        } else {
          // Inside box center fallback
          pushZ += radius;
        }
      }
    }

    return { hit, pushX, pushZ, tag };
  }
}
