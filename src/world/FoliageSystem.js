import * as THREE from 'three';
import {
  ROAD_SEGMENTS,
  GRAPH_NODES,
  ROAD_WIDTH,
  DEPOTS,
  UTILITY_POIS,
  getTerrainHeight
} from './MapData.js';

/**
 * Replaces all legacy cone/box trees with the external multi-species
 * /assets/lodbillboard_summer_trees_pack.glb (Pine, Maple, Crabapple).
 * Splits child tree models into an array, normalizes each to unit height grounded at y = 0,
 * and scatters randomly at 6m - 12m heights with random Y rotation & castShadow via InstancedMesh.
 */
export class FoliageSystem {
  constructor(scene, treesPackGltf = null, excludedBoxes = []) {
    this.scene = scene;
    this.excludedBoxes = excludedBoxes;

    this.treeTransforms = this._generateTreeTransforms();
    this.grassTransforms = this._generateGrassTransforms();

    if (treesPackGltf && treesPackGltf.scene) {
      this._buildInstancedTreesFromPack(treesPackGltf);
    }
    this._buildInstancedGrass();
  }

  _isBlocked(x, z, roadClearance = 11.0) {
    if (x < -760 || x > 760 || z < -375 || z > 375) return true;

    for (const seg of ROAD_SEGMENTS) {
      const a = GRAPH_NODES[seg.from];
      const b = GRAPH_NODES[seg.to];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const lenSq = dx * dx + dz * dz;
      const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / lenSq));
      const px = a.x + t * dx;
      const pz = a.z + t * dz;
      if (Math.hypot(x - px, z - pz) < ROAD_WIDTH * 0.5 + roadClearance) {
        return true;
      }
    }

    for (const d of DEPOTS) {
      if (x > d.yard.minX - 8 && x < d.yard.maxX + 8 && z > d.yard.minZ - 8 && z < d.yard.maxZ + 8) {
        return true;
      }
    }

    for (const poi of UTILITY_POIS) {
      if (Math.abs(x - poi.x) < 34 && Math.abs(z - poi.z) < 34) {
        return true;
      }
    }

    for (const b of this.excludedBoxes) {
      if (x > b.minX - 4.5 && x < b.maxX + 4.5 && z > b.minZ - 4.5 && z < b.maxZ + 4.5) {
        return true;
      }
    }

    return false;
  }

  _seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  _generateTreeTransforms() {
    const rand = this._seededRand(42077);
    const list = [];

    // 1. Roadside tree avenues flanking both sides of every road segment
    for (const seg of ROAD_SEGMENTS) {
      const a = GRAPH_NODES[seg.from];
      const b = GRAPH_NODES[seg.to];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      const ux = dx / len;
      const uz = dz / len;
      const nx = -uz;
      const nz = ux;

      const count = Math.floor(len / 14);
      for (let i = 0; i <= count; i++) {
        const dist = (i / Math.max(1, count)) * len + (rand() - 0.5) * 5;
        for (const side of [-1, 1]) {
          const offset = ROAD_WIDTH * 0.5 + 4.5 + rand() * 9.5;
          const x = a.x + ux * dist + nx * side * offset;
          const z = a.z + uz * dist + nz * side * offset;
          if (this._isBlocked(x, z, 3.2)) continue;
          list.push({
            x,
            y: getTerrainHeight(x, z),
            z,
            rotY: rand() * Math.PI * 2,
            heightM: 6.2 + rand() * 5.8, // 6.2m - 12.0m natural height range
            variantSeed: rand()
          });
        }
      }
    }

    // 2. Empty open lots & outer park belts
    for (let i = 0; i < 240; i++) {
      const x = (rand() - 0.5) * 1440;
      const z = (rand() - 0.5) * 700;
      if (this._isBlocked(x, z, 6.0)) continue;
      list.push({
        x,
        y: getTerrainHeight(x, z),
        z,
        rotY: rand() * Math.PI * 2,
        heightM: 6.5 + rand() * 5.5,
        variantSeed: rand()
      });
    }

    return list;
  }

  _generateGrassTransforms() {
    const rand = this._seededRand(99123);
    const list = [];

    for (const seg of ROAD_SEGMENTS) {
      const a = GRAPH_NODES[seg.from];
      const b = GRAPH_NODES[seg.to];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      const ux = dx / len;
      const uz = dz / len;
      const nx = -uz;
      const nz = ux;

      const clusters = Math.floor(len / 5.0);
      for (let i = 0; i < clusters; i++) {
        const dist = rand() * len;
        for (const side of [-1, 1]) {
          const offset = ROAD_WIDTH * 0.5 + 1.5 + rand() * 6.5;
          const x = a.x + ux * dist + nx * side * offset;
          const z = a.z + uz * dist + nz * side * offset;
          if (this._isBlocked(x, z, 0.9)) continue;
          list.push({
            x,
            y: getTerrainHeight(x, z),
            z,
            rotY: rand() * Math.PI * 2,
            scale: 0.65 + rand() * 0.65
          });
        }
      }
    }
    return list;
  }

  /**
   * Splits every tree variant mesh inside lodbillboard_summer_trees_pack.glb into an array,
   * normalizes each tree's geometry to height = 1.0m with root flush at y = 0 & centered X/Z,
   * and instantiates each species via InstancedMesh for locked 60 FPS!
   */
  _extractTreeVariants(treesPackGltf) {
    const root = treesPackGltf.scene.clone(true);
    root.updateMatrixWorld(true);

    const variants = [];
    root.traverse((child) => {
      if (!child.isMesh || !child.geometry) return;

      // Bake world transform of this individual tree species
      const geo = child.geometry.clone();
      geo.applyMatrix4(child.matrixWorld);
      geo.computeBoundingBox();

      const box = geo.boundingBox;
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      if (size.y < 0.001) return;

      // Center X/Z around trunk and ground root cleanly at y = 0, then scale to unit height (1.0m)
      geo.translate(-center.x, -box.min.y, -center.z);
      const unitScale = 1.0 / size.y;
      geo.scale(unitScale, unitScale, unitScale);
      geo.computeBoundingBox();

      const rawMat = Array.isArray(child.material) ? child.material[0] : child.material;
      const mat = rawMat.clone();
      // Enable crisp foliage alpha cutouts for billboard/leaf textures & proper shadow silhouettes
      mat.side = THREE.DoubleSide;
      if (mat.map) {
        mat.alphaTest = 0.42;
        mat.transparent = false;
      }
      if ('envMapIntensity' in mat) mat.envMapIntensity = 0.9;
      mat.needsUpdate = true;

      variants.push({ name: child.name, geometry: geo, material: mat });
    });

    return variants;
  }

  _buildInstancedTreesFromPack(treesPackGltf) {
    const variants = this._extractTreeVariants(treesPackGltf);
    if (variants.length === 0 || this.treeTransforms.length === 0) return;

    // Partition transforms randomly across the extracted tree species (Pine, Maple, Crabapple)
    const buckets = variants.map(() => []);
    for (const t of this.treeTransforms) {
      const idx = Math.min(variants.length - 1, Math.floor(t.variantSeed * variants.length));
      buckets[idx].push(t);
    }

    const dummy = new THREE.Object3D();

    for (let v = 0; v < variants.length; v++) {
      const transforms = buckets[v];
      if (transforms.length === 0) continue;

      const { geometry, material } = variants[v];
      const inst = new THREE.InstancedMesh(geometry, material, transforms.length);
      inst.castShadow = true;
      inst.receiveShadow = true;

      for (let i = 0; i < transforms.length; i++) {
        const t = transforms[i];
        dummy.position.set(t.x, t.y, t.z);
        dummy.rotation.set(0, t.rotY, 0);
        // Unit height = 1.0m -> uniform scale = desired height in meters (6.2m - 12.0m)
        dummy.scale.setScalar(t.heightM);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }

      inst.instanceMatrix.needsUpdate = true;
      this.scene.add(inst);
    }
  }

  _buildInstancedGrass() {
    const count = this.grassTransforms.length;
    if (count === 0) return;

    const positions = new Float32Array([
      -0.45, 0, 0,   0.45, 0, 0,   0.0, 0.72, 0.08,
      -0.22, 0, -0.38,  0.22, 0, 0.38,  -0.06, 0.66, 0.0,
      -0.22, 0, 0.38,   0.22, 0, -0.38,  0.05, 0.58, -0.05
    ]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      color: 0x4d7c0f,
      roughness: 0.88,
      metalness: 0.0,
      side: THREE.DoubleSide
    });

    const inst = new THREE.InstancedMesh(geo, mat, count);
    inst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const t = this.grassTransforms[i];
      dummy.position.set(t.x, t.y - 0.02, t.z);
      dummy.rotation.set(0, t.rotY, 0);
      dummy.scale.set(t.scale, t.scale * (0.85 + (i % 5) * 0.1), t.scale);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);

      const v = 0.78 + ((i * 53) % 100) / 280;
      tint.setRGB(v * 0.95, v * 1.05, v * 0.85);
      inst.setColorAt(i, tint);
    }

    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    this.scene.add(inst);
  }
}
