import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  CITY_TILE_CONFIG,
  GRAPH_NODES,
  ROAD_SEGMENTS,
  ROAD_WIDTH,
  DEPOTS,
  UTILITY_POIS,
  SPEED_CAMERAS,
  getTerrainHeight
} from './MapData.js';
import { FoliageSystem } from './FoliageSystem.js';

export class WorldBuilder {
  constructor(scene, collisionWorld, assets = {}) {
    this.scene = scene;
    this.collisionWorld = collisionWorld;
    this.assets = assets;

    this.trafficLights = [];
    this.poiRings = [];
    this.roadMaterials = [];
    this.parkingZoneGroup = null;
    this.parkingZoneMat = null;
    this.pickupBeacon = null;

    this._buildBaseGround();

    if (this.assets.cityGltf && this.assets.cityGltf.scene) {
      this._buildTiledCityFromGLB(this.assets.cityGltf);
      this._buildAvenueMarkings();
    } else {
      this._buildFallbackRoads();
    }

    this._buildDepotBays();
    this._buildUtilityPOIs();
    this._buildTrafficLights();
    this._buildSpeedCameras();
    this._buildJobMarkers();

    // InstancedMesh roadside summer trees (Pine, Maple, Crabapple from trees pack GLB) & grass
    this.foliage = new FoliageSystem(
      this.scene,
      this.assets.treesPackGltf,
      this.collisionWorld.staticBoxes
    );
  }

  _buildBaseGround() {
    // Distant horizon apron slightly below y = 0 (-0.25m) so there is zero Z-fighting with city.glb roads
    const geo = new THREE.PlaneGeometry(3200, 3200);
    geo.rotateX(-Math.PI / 2);
    const grassTex = this.assets.grassTextures || {};

    const setupTex = (t) => {
      if (!t) return null;
      const c = t.clone();
      c.wrapS = THREE.RepeatWrapping;
      c.wrapT = THREE.RepeatWrapping;
      c.repeat.set(140, 140);
      c.needsUpdate = true;
      return c;
    };

    const mat = new THREE.MeshStandardMaterial({
      color: grassTex.map ? 0xa3be94 : 0x557a46,
      map: setupTex(grassTex.map),
      normalMap: setupTex(grassTex.normalMap),
      roughnessMap: setupTex(grassTex.roughnessMap),
      roughness: 0.94,
      metalness: 0.0
    });
    const ground = new THREE.Mesh(geo, mat);
    ground.position.y = -0.26;
    ground.receiveShadow = true;
    this.scene.add(ground);
  }

  /**
   * 1. Scales /assets/city.glb to truck-proportioned road width (18m avenues)
   * 2. Measures exact size.x, size.z via THREE.Box3().setFromObject(cityModel)
   * 3. Aligns RoadsGround flush to y = 0.00 (receiveShadow = true for roads, castShadow = true for buildings)
   * 4. Optimizes geometry by merging per material so 3x3 tiling via cityTile.clone() runs at locked 60 FPS
   * 5. Extracts real building colliders into CollisionWorld for every tile
   */
  _buildTiledCityFromGLB(cityGltf) {
    const rawCity = cityGltf.scene.clone(true);
    rawCity.scale.setScalar(CITY_TILE_CONFIG.scale);
    rawCity.updateMatrixWorld(true);

    // Measure exact scaled dimensions of the city block using Box3
    const cityBox = new THREE.Box3().setFromObject(rawCity);
    const citySize = new THREE.Vector3();
    const cityCenter = new THREE.Vector3();
    cityBox.getSize(citySize);
    cityBox.getCenter(cityCenter);

    // Determine exact top Y of the road surface (RoadsGround) so we place roads flush at y = 0
    let roadTopY = cityBox.min.y;
    let foundRoadMesh = false;
    const tileBuildingBoxes = []; // local centered building AABBs for collision extraction

    // Group geometries by (material + isRoad) for high-FPS batched tile rendering
    const buckets = new Map();
    const centerShift = new THREE.Matrix4().makeTranslation(-cityCenter.x, 0, -cityCenter.z);

    rawCity.traverse((child) => {
      if (!child.isMesh || !child.geometry) return;

      const mat = Array.isArray(child.material) ? child.material[0] : child.material;
      const matName = (mat?.name || child.name || '').toLowerCase();
      const isRoad = matName.includes('road') || matName.includes('ground');

      // Bake world transform centered at tile (0, *, 0)
      const bakedMatrix = centerShift.clone().multiply(child.matrixWorld);
      const meshBox = new THREE.Box3().setFromObject(child);

      if (isRoad) {
        if (!foundRoadMesh || meshBox.max.y > roadTopY) {
          roadTopY = meshBox.max.y;
          foundRoadMesh = true;
        }
      } else {
        // Record building footprint (ignore tiny sidewalk curbs / props < 2.2m tall)
        const bh = meshBox.max.y - meshBox.min.y;
        const bw = meshBox.max.x - meshBox.min.x;
        const bd = meshBox.max.z - meshBox.min.z;
        if (bh > 2.4 && bw > 2.0 && bd > 2.0) {
          tileBuildingBoxes.push({
            cx: (meshBox.min.x + meshBox.max.x) * 0.5 - cityCenter.x,
            cz: (meshBox.min.z + meshBox.max.z) * 0.5 - cityCenter.z,
            w: bw,
            d: bd
          });
        }
      }

      // Normalize geometry for safe merging (non-indexed, position + normal + uv)
      const g = child.geometry.index ? child.geometry.toNonIndexed() : child.geometry.clone();
      g.applyMatrix4(bakedMatrix);
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) {
        const count = g.attributes.position.count;
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
      }
      // Keep consistent attribute set so mergeGeometries never fails
      for (const attr of Object.keys(g.attributes)) {
        if (attr !== 'position' && attr !== 'normal' && attr !== 'uv') {
          g.deleteAttribute(attr);
        }
      }

      const key = `${mat ? mat.uuid : 'default'}_${isRoad ? 'road' : 'bldg'}`;
      if (!buckets.has(key)) {
        buckets.set(key, { material: mat, isRoad, geos: [] });
      }
      buckets.get(key).geos.push(g);
    });

    // Build single optimized master tile centered at X=0, Z=0 with road surface aligned at Y=0
    const cityTile = new THREE.Group();
    cityTile.name = 'CityMasterTile';

    for (const bucket of buckets.values()) {
      const merged = mergeGeometries(bucket.geos, false);
      bucket.geos.forEach((g) => g.dispose());
      if (!merged) continue;

      // Shift vertically so roadTopY lands at exact y = 0.00
      merged.translate(0, -roadTopY, 0);

      const mat = bucket.material;
      if (mat && 'envMapIntensity' in mat) {
        mat.envMapIntensity = bucket.isRoad ? 0.9 : 1.05;
      }
      if (bucket.isRoad && mat) {
        this.roadMaterials.push(mat);
      }

      const mesh = new THREE.Mesh(merged, mat);
      if (bucket.isRoad) {
        mesh.receiveShadow = true;
        mesh.castShadow = false;
      } else {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
      cityTile.add(mesh);
    }

    // Tile seamlessly into a 3x3 grid using cityTile.clone() spaced strictly by citySize.x & citySize.z
    const halfX = Math.floor(CITY_TILE_CONFIG.gridX / 2);
    const halfZ = Math.floor(CITY_TILE_CONFIG.gridZ / 2);
    const cityGridGroup = new THREE.Group();
    cityGridGroup.name = 'TiledCity3x3';

    for (let ix = -halfX; ix <= halfX; ix++) {
      for (let iz = -halfZ; iz <= halfZ; iz++) {
        const tile = (ix === 0 && iz === 0) ? cityTile : cityTile.clone();
        const tx = CITY_TILE_CONFIG.anchorOffsetX + ix * citySize.x;
        const tz = CITY_TILE_CONFIG.anchorOffsetZ + iz * citySize.z;
        tile.position.set(tx, 0, tz);
        cityGridGroup.add(tile);

        // Register deduplicated building colliders inside playable bounds
        for (const b of tileBuildingBoxes) {
          const wx = tx + b.cx;
          const wz = tz + b.cz;
          if (Math.abs(wx) < 780 && Math.abs(wz) < 400) {
            this.collisionWorld.addBox(wx, wz, b.w * 0.96, b.d * 0.96, 'building');
          }
        }
      }
    }

    this.scene.add(cityGridGroup);
  }

  _buildAvenueMarkings() {
    // Crisp highway lane markings + PBR asphalt strip overlay along the 3x3 open avenues (y = 0.025)
    const roadTex = this.assets.roadTextures || {};
    const lineWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    const lineYellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.65 });

    for (const seg of ROAD_SEGMENTS) {
      const a = GRAPH_NODES[seg.from];
      const b = GRAPH_NODES[seg.to];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const length = Math.hypot(dx, dz);
      const angle = Math.atan2(dx, dz);
      const cx = (a.x + b.x) / 2;
      const cz = (a.z + b.z) / 2;

      // Subtle PBR asphalt overlay strip along open corridors so lanes are unmistakable
      const cloneTex = (t, ru, rv) => {
        if (!t) return null;
        const c = t.clone();
        c.wrapS = THREE.RepeatWrapping;
        c.wrapT = THREE.RepeatWrapping;
        c.repeat.set(ru, rv);
        c.needsUpdate = true;
        return c;
      };
      const stripMat = new THREE.MeshStandardMaterial({
        color: roadTex.map ? 0xdbe2ea : 0x2d3748,
        map: cloneTex(roadTex.map, 1, Math.max(1, Math.round(length / 18))),
        normalMap: cloneTex(roadTex.normalMap, 1, Math.max(1, Math.round(length / 18))),
        roughnessMap: cloneTex(roadTex.roughnessMap, 1, Math.max(1, Math.round(length / 18))),
        roughness: 0.86,
        metalness: 0.06,
        polygonOffset: true,
        polygonOffsetFactor: -1
      });
      this.roadMaterials.push(stripMat);

      const strip = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_WIDTH, length + ROAD_WIDTH * 0.25), stripMat);
      strip.rotation.x = -Math.PI / 2;
      strip.rotation.z = -angle;
      strip.position.set(cx, 0.025, cz);
      strip.receiveShadow = true;
      this.scene.add(strip);

      // Center yellow dashed divider
      const dashCount = Math.floor(length / 14);
      for (let i = 1; i < dashCount; i++) {
        const t = i / dashCount;
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 5.2), lineYellowMat);
        dash.rotation.x = -Math.PI / 2;
        dash.rotation.z = -angle;
        dash.position.set(a.x + dx * t, 0.045, a.z + dz * t);
        this.scene.add(dash);
      }

      // White edge shoulder lines
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      for (const side of [-1, 1]) {
        const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.24, length), lineWhiteMat);
        edge.rotation.x = -Math.PI / 2;
        edge.rotation.z = -angle;
        edge.position.set(
          cx + cosA * side * (ROAD_WIDTH / 2 - 0.6),
          0.042,
          cz - sinA * side * (ROAD_WIDTH / 2 - 0.6)
        );
        this.scene.add(edge);
      }
    }
  }

  _buildFallbackRoads() {
    this._buildAvenueMarkings();
  }

  updateWetness(isRain) {
    const targetRoughness = isRain ? 0.24 : 0.86;
    const targetMetalness = isRain ? 0.28 : 0.06;
    const targetEnv = isRain ? 1.55 : 0.95;
    for (const m of this.roadMaterials) {
      if ('roughness' in m) m.roughness = targetRoughness;
      if ('metalness' in m) m.metalness = targetMetalness;
      if ('envMapIntensity' in m) m.envMapIntensity = targetEnv;
    }
  }

  _buildDepotBays() {
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.88, metalness: 0.05 });
    const bayMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.82 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 });

    for (const d of DEPOTS) {
      const yw = d.yard.maxX - d.yard.minX;
      const yd = d.yard.maxZ - d.yard.minZ;
      const ycx = (d.yard.minX + d.yard.maxX) / 2;
      const ycz = (d.yard.minZ + d.yard.maxZ) / 2;

      const pad = new THREE.Mesh(new THREE.PlaneGeometry(yw, yd), concreteMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(ycx, 0.02, ycz);
      pad.receiveShadow = true;
      this.scene.add(pad);

      const bayOutline = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 15.2), bayMat);
      bayOutline.rotation.x = -Math.PI / 2;
      bayOutline.rotation.z = d.bay.yaw;
      bayOutline.position.set(d.bay.x, 0.04, d.bay.z);
      bayOutline.receiveShadow = true;
      this.scene.add(bayOutline);

      // Corner bollards around depot yard entrance
      for (const sx of [-2.8, 2.8]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.1, 8), stripeMat);
        post.position.set(d.bay.x + sx, 0.55, d.bay.z + 7.4);
        post.castShadow = true;
        this.scene.add(post);
      }
    }
  }

  _buildOptimizedGasStationMaster() {
    if (!this.assets.gasStationGltf || !this.assets.gasStationGltf.scene) return null;

    const raw = this.assets.gasStationGltf.scene.clone(true);
    // Scale 1.15x -> canopy height clearance ~7.5m (plenty of room for 3.8m Scania + 4.0m trailer)
    const gasScale = 1.15;
    raw.scale.setScalar(gasScale);
    raw.updateMatrixWorld(true);

    // Center horizontally around the Fuel_pump island so pumps sit right next to the green trigger zone
    // and ground AsphaltDamaged surface cleanly at y = 0.04
    const pumpBox = new THREE.Box3();
    let hasPump = false;
    let floorY = 0;
    let hasFloor = false;

    raw.traverse((child) => {
      if (!child.isMesh) return;
      const nm = (child.name || '').toLowerCase();
      if (nm.includes('fuel_pump') || nm.includes('the_ceiling')) {
        pumpBox.union(new THREE.Box3().setFromObject(child));
        hasPump = true;
      }
      if (nm.includes('asphaltdamaged')) {
        const b = new THREE.Box3().setFromObject(child);
        if (!hasFloor) { floorY = b.max.y; hasFloor = true; }
      }
    });

    const center = hasPump
      ? pumpBox.getCenter(new THREE.Vector3())
      : new THREE.Box3().setFromObject(raw).getCenter(new THREE.Vector3());

    // Shift pump island slightly (+5.5m Z) so the truck refueling bay lands right at local (0, 0, 0) under the canopy
    const shiftMat = new THREE.Matrix4().makeTranslation(-center.x, -floorY + 0.04, -center.z + 3.8);
    const buckets = new Map();

    raw.traverse((child) => {
      if (!child.isMesh || !child.geometry) return;
      const mat = Array.isArray(child.material) ? child.material[0] : child.material;
      const nm = (child.name || '').toLowerCase();
      const isGround = nm.includes('asphalt') || nm.includes('sidewalk');

      // Filter out far-away extraneous road pieces > 55m from station center
      const mb = new THREE.Box3().setFromObject(child);
      const mc = mb.getCenter(new THREE.Vector3());
      if (Math.hypot(mc.x - center.x, mc.z - center.z) > 52) return;

      const g = child.geometry.index ? child.geometry.toNonIndexed() : child.geometry.clone();
      g.applyMatrix4(shiftMat.clone().multiply(child.matrixWorld));
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) {
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      }
      for (const attr of Object.keys(g.attributes)) {
        if (attr !== 'position' && attr !== 'normal' && attr !== 'uv') g.deleteAttribute(attr);
      }

      const key = `${mat ? mat.uuid : 'def'}_${isGround ? 'g' : 's'}`;
      if (!buckets.has(key)) buckets.set(key, { material: mat, isGround, geos: [] });
      buckets.get(key).geos.push(g);
    });

    const master = new THREE.Group();
    for (const bucket of buckets.values()) {
      const merged = mergeGeometries(bucket.geos, false);
      bucket.geos.forEach((g) => g.dispose());
      if (!merged) continue;
      if (bucket.material && 'envMapIntensity' in bucket.material) {
        bucket.material.envMapIntensity = 1.05;
      }
      const mesh = new THREE.Mesh(merged, bucket.material);
      mesh.castShadow = !bucket.isGround;
      mesh.receiveShadow = true;
      master.add(mesh);
    }

    return master;
  }

  _buildUtilityPOIs() {
    const padMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.88 });
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.55 });
    const gasStationMaster = this._buildOptimizedGasStationMaster();

    for (const poi of UTILITY_POIS) {
      if (poi.type === 'fuel' && gasStationMaster) {
        // Place real 3D gas_station.glb model replacing the old boxy canopy!
        const station = gasStationMaster.clone();
        station.position.set(poi.x, 0, poi.z);
        station.rotation.y = poi.yaw || 0;
        this.scene.add(station);

        // Bright glowing green rectangular refueling lane trigger zone under canopy beside pumps
        const zoneMat = new THREE.MeshBasicMaterial({
          color: 0x22c55e,
          transparent: true,
          opacity: 0.36,
          side: THREE.DoubleSide
        });
        const laneZone = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 5.2), zoneMat);
        laneZone.rotation.x = -Math.PI / 2;
        laneZone.rotation.z = poi.yaw || 0;
        laneZone.position.set(poi.x, 0.08, poi.z);
        this.scene.add(laneZone);
      } else {
        const pad = new THREE.Mesh(new THREE.PlaneGeometry(36, 24), padMat);
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(poi.x, 0.02, poi.z);
        pad.receiveShadow = true;
        this.scene.add(pad);

        const roof = new THREE.Mesh(
          new THREE.BoxGeometry(20, 1.3, 9),
          new THREE.MeshStandardMaterial({ color: poi.color, roughness: 0.32, metalness: 0.35 })
        );
        roof.position.set(poi.x, 6.2, poi.z + 9.5);
        roof.castShadow = true;
        this.scene.add(roof);

        for (const sx of [-8.5, 8.5]) {
          const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 6, 0.9), pillarMat);
          p.position.set(poi.x + sx, 3, poi.z + 9.5);
          p.castShadow = true;
          this.scene.add(p);
        }
      }

      const ringGeo = new THREE.RingGeometry(4.4, 5.4, 32);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: poi.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(poi.x, 0.09, poi.z);
      this.scene.add(ring);
      this.poiRings.push({ mesh: ring });
    }
  }

  _buildTrafficLights() {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.65 });
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.4 });

    for (const node of Object.values(GRAPH_NODES)) {
      if (!node.hasTrafficLight) continue;

      const tl = {
        id: node.id,
        x: node.x,
        z: node.z,
        timer: Math.random() * 16,
        cycleDuration: 22,
        nsState: 'green',
        ewState: 'red',
        bulbs: { ns: [], ew: [] }
      };

      const corners = [
        { ox: 11.5, oz: -11.5, axis: 'ns' },
        { ox: -11.5, oz: 11.5, axis: 'ns' },
        { ox: 11.5, oz: 11.5, axis: 'ew' },
        { ox: -11.5, oz: -11.5, axis: 'ew' }
      ];

      for (const c of corners) {
        const px = node.x + c.ox;
        const pz = node.z + c.oz;
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 6.4, 10), poleMat);
        pole.position.set(px, 3.2, pz);
        pole.castShadow = true;
        this.scene.add(pole);

        const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.2, 0.9), housingMat);
        box.position.set(px, 6.0, pz);
        box.castShadow = true;
        this.scene.add(box);

        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.38, 12, 12),
          new THREE.MeshBasicMaterial({ color: 0x22c55e })
        );
        bulb.position.set(px, 6.0, pz);
        this.scene.add(bulb);
        tl.bulbs[c.axis].push(bulb);
      }

      this.trafficLights.push(tl);
    }
  }

  _buildSpeedCameras() {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.6 });
    const camMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.25 });

    for (const sc of SPEED_CAMERAS) {
      const y = getTerrainHeight(sc.x, sc.z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 4.5, 10), poleMat);
      pole.position.set(sc.x, y + 2.25, sc.z);
      pole.castShadow = true;
      this.scene.add(pole);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.8), camMat);
      head.position.set(sc.x, y + 4.4, sc.z);
      head.castShadow = true;
      this.scene.add(head);
    }
  }

  _buildJobMarkers() {
    this.parkingZoneGroup = new THREE.Group();
    this.parkingZoneMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.44,
      side: THREE.DoubleSide
    });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 14.8), this.parkingZoneMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.09;
    this.parkingZoneGroup.add(floor);

    const postGeo = new THREE.BoxGeometry(0.28, 2.8, 0.28);
    for (const [px, pz] of [[-2.3, -7.1], [2.3, -7.1], [-2.3, 7.1], [2.3, 7.1]]) {
      const post = new THREE.Mesh(postGeo, this.parkingZoneMat);
      post.position.set(px, 1.4, pz);
      this.parkingZoneGroup.add(post);
    }

    this.parkingZoneGroup.visible = false;
    this.scene.add(this.parkingZoneGroup);

    const beaconGeo = new THREE.ConeGeometry(1.4, 3.2, 4);
    beaconGeo.rotateX(Math.PI);
    this.pickupBeacon = new THREE.Mesh(
      beaconGeo,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    this.pickupBeacon.visible = false;
    this.scene.add(this.pickupBeacon);
  }

  setParkingZone(bay, visible, isAligned = false) {
    if (!visible || !bay) {
      this.parkingZoneGroup.visible = false;
      return;
    }
    this.parkingZoneGroup.visible = true;
    this.parkingZoneGroup.position.set(bay.x, 0, bay.z);
    this.parkingZoneGroup.rotation.y = bay.yaw;
    this.parkingZoneMat.color.setHex(isAligned ? 0x22c55e : 0xf59e0b);
  }

  setPickupBeacon(x, z, visible) {
    this.pickupBeacon.visible = visible;
    if (visible) {
      this.pickupBeacon.position.set(x, 6.8 + Math.sin(performance.now() * 0.004) * 0.8, z);
      this.pickupBeacon.rotation.y += 0.03;
    }
  }

  getTrafficLightState(nodeId, travelAxis) {
    const tl = this.trafficLights.find((t) => t.id === nodeId);
    if (!tl) return 'green';
    return travelAxis === 'ns' ? tl.nsState : tl.ewState;
  }

  update(dt) {
    const now = performance.now() * 0.003;
    for (const r of this.poiRings) {
      const s = 1 + Math.sin(now) * 0.06;
      r.mesh.scale.set(s, s, 1);
    }

    for (const tl of this.trafficLights) {
      tl.timer = (tl.timer + dt) % tl.cycleDuration;
      if (tl.timer < 9) {
        tl.nsState = 'green';
        tl.ewState = 'red';
      } else if (tl.timer < 11) {
        tl.nsState = 'yellow';
        tl.ewState = 'red';
      } else if (tl.timer < 20) {
        tl.nsState = 'red';
        tl.ewState = 'green';
      } else {
        tl.nsState = 'red';
        tl.ewState = 'yellow';
      }

      const colorMap = { green: 0x22c55e, yellow: 0xfacc15, red: 0xef4444 };
      for (const b of tl.bulbs.ns) b.material.color.setHex(colorMap[tl.nsState]);
      for (const b of tl.bulbs.ew) b.material.color.setHex(colorMap[tl.ewState]);
    }
  }
}
