import * as THREE from 'three';
import { GRAPH_NODES, ROAD_SEGMENTS, LANE_OFFSET, getTerrainHeight } from '../world/MapData.js';

function buildAdjacency() {
  const adj = {};
  for (const id of Object.keys(GRAPH_NODES)) adj[id] = [];
  for (const seg of ROAD_SEGMENTS) {
    adj[seg.from].push({ to: seg.to, speedLimit: seg.speedLimit });
    adj[seg.to].push({ to: seg.from, speedLimit: seg.speedLimit });
  }
  return adj;
}

/**
 * Normalizes a preloaded car GLTF once into a reusable template Group:
 * - Strips embedded cameras/lights
 * - Aligns forward nose cleanly along -Z (our traffic movement forward axis)
 * - Scales length to 4.35m (realistic 4.2m - 4.5m passenger car next to 6.6m semi-truck)
 * - Grounds wheels flush to y = 0
 * - Enables castShadow & receiveShadow on every mesh
 */
function buildNormalizedCarTemplate(gltf, targetLength = 4.35) {
  const template = new THREE.Group();
  const model = gltf.scene.clone(true);

  const toRemove = [];
  model.traverse((n) => {
    if (n.isLight || n.isCamera) toRemove.push(n);
  });
  for (const n of toRemove) n.parent?.remove(n);

  model.updateMatrixWorld(true);

  // Detect front vs rear orientation from wheel/caliper/light nodes
  const frontBox = new THREE.Box3();
  const rearBox = new THREE.Box3();
  let hasFront = false;
  let hasRear = false;

  model.traverse((node) => {
    if (!node.isMesh) return;
    const nm = `${node.name || ''} ${node.parent?.name || ''}`.toLowerCase();
    if (/front|headlight|hood|bonnet/.test(nm)) {
      frontBox.union(new THREE.Box3().setFromObject(node));
      hasFront = true;
    } else if (/rear|taillight|trunk|exhaust/.test(nm)) {
      rearBox.union(new THREE.Box3().setFromObject(node));
      hasRear = true;
    }
  });

  // All 4 Alfa Romeo GLBs face +Z natively -> rotate Math.PI to face -Z
  let alignYaw = Math.PI;
  if (hasFront && hasRear) {
    const fc = frontBox.getCenter(new THREE.Vector3());
    const rc = rearBox.getCenter(new THREE.Vector3());
    const dx = fc.x - rc.x;
    const dz = fc.z - rc.z;
    if (Math.hypot(dx, dz) > 0.0005) {
      alignYaw = Math.PI - Math.atan2(dx, dz);
    }
  } else {
    const rawSize = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
    alignYaw = rawSize.x > rawSize.z * 1.15 ? Math.PI / 2 : Math.PI;
  }

  const alignPivot = new THREE.Group();
  alignPivot.rotation.y = alignYaw;
  alignPivot.add(model);
  alignPivot.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(alignPivot);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());

  const maxSpan = Math.max(size.z, 0.0001);
  const scale = targetLength / maxSpan;

  const wrapper = new THREE.Group();
  wrapper.scale.setScalar(scale);
  alignPivot.position.set(-center.x, -box.min.y, -center.z);
  wrapper.add(alignPivot);

  model.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const m of mats) {
        if (m && 'envMapIntensity' in m) m.envMapIntensity = 1.25;
      }
    }
  });

  template.add(wrapper);
  return template;
}

class AIVehicle {
  constructor(scene, adj, startNodeId, nextNodeId, carTemplate, maxSpeed = 14.5) {
    this.adj = adj;
    this.radius = 2.0;
    this.maxSpeed = maxSpeed;
    this.fromId = startNodeId;
    this.toId = nextNodeId;
    this.t = Math.random() * 0.65 + 0.15;
    this.speed = maxSpeed * 0.7;
    this.x = 0;
    this.z = 0;
    this.yaw = 0;
    this.stopTimer = 0;

    // Clone from preloaded normalized GLB template (zero runtime GLTF parsing lag!)
    this.mesh = carTemplate.clone(true);
    scene.add(this.mesh);
    this._updateTransformFromSegment();
  }

  notifyCollision() {
    this.speed = 0;
    this.stopTimer = 2.0;
  }

  _getSegmentInfo() {
    const a = GRAPH_NODES[this.fromId];
    const b = GRAPH_NODES[this.toId];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.max(1, Math.hypot(dx, dz));
    const ux = dx / len;
    const uz = dz / len;
    // Right-hand European traffic normal
    const rx = -uz;
    const rz = ux;
    return { a, b, len, ux, uz, rx, rz };
  }

  _updateTransformFromSegment() {
    const { a, len, ux, uz, rx, rz } = this._getSegmentInfo();
    const dist = this.t * len;
    this.x = a.x + ux * dist + rx * LANE_OFFSET;
    this.z = a.z + uz * dist + rz * LANE_OFFSET;
    // Forward in Three.js is (-sin(yaw), -cos(yaw)) = (ux, uz) => yaw = atan2(-ux, -uz)
    this.yaw = Math.atan2(-ux, -uz);

    const y = getTerrainHeight(this.x, this.z);
    this.mesh.position.set(this.x, y, this.z);
    this.mesh.rotation.y = this.yaw;
  }

  update(dt, worldBuilder, playerPhysics, allAI) {
    if (this.stopTimer > 0) {
      this.stopTimer -= dt;
      this.speed = 0;
      return;
    }

    const { b, len, ux, uz } = this._getSegmentInfo();
    const distToNode = (1 - this.t) * len;
    let desiredSpeed = this.maxSpeed;

    // Obey traffic lights
    if (b.hasTrafficLight && distToNode > 10 && distToNode < 26) {
      const axis = Math.abs(uz) > Math.abs(ux) ? 'ns' : 'ew';
      const lightState = worldBuilder.getTrafficLightState(b.id, axis);
      if (lightState !== 'green') desiredSpeed = 0;
    }

    // Brake smoothly for player tractor, trailer, or AI cars ahead
    const checkObstacle = (ox, oz, safeDist) => {
      const dx = ox - this.x;
      const dz = oz - this.z;
      const forwardDot = dx * ux + dz * uz;
      if (forwardDot > 0 && forwardDot < safeDist) {
        const lateralDist = Math.abs(-dx * uz + dz * ux);
        if (lateralDist < 3.6) {
          if (forwardDot < safeDist * 0.55) desiredSpeed = 0;
          else desiredSpeed = Math.min(desiredSpeed, this.maxSpeed * 0.35);
        }
      }
    };

    checkObstacle(playerPhysics.x, playerPhysics.z, 20);
    if (playerPhysics.trailer) {
      checkObstacle(playerPhysics.trailer.x, playerPhysics.trailer.z, 21);
    }
    for (const other of allAI) {
      if (other === this) continue;
      checkObstacle(other.x, other.z, 16);
    }

    const accel = desiredSpeed < this.speed ? 12.0 : 4.5;
    this.speed += (desiredSpeed - this.speed) * Math.min(1, accel * dt);
    if (this.speed < 0.05 && desiredSpeed === 0) this.speed = 0;

    this.t += (this.speed * dt) / len;
    if (this.t >= 1.0) {
      const prevFrom = this.fromId;
      this.fromId = this.toId;
      const neighbors = this.adj[this.fromId].filter((n) => n.to !== prevFrom);
      const pool = neighbors.length > 0 ? neighbors : this.adj[this.fromId];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      this.toId = pick.to;
      this.t = 0.02;
    }

    this._updateTransformFromSegment();
  }
}

export class TrafficSystem {
  constructor(scene, aiCarGltfs = []) {
    this.scene = scene;
    this.adj = buildAdjacency();
    this.vehicles = [];

    // Pre-normalize the 4 Alfa Romeo GLB models ONCE, then clone() for each AI vehicle
    const targetLengths = [4.35, 4.15, 4.15, 4.55]; // Giulietta, 4C, 4C Spider, Giulia GTAm
    this.templates = aiCarGltfs.map((gltf, idx) =>
      buildNormalizedCarTemplate(gltf, targetLengths[idx % targetLengths.length])
    );

    if (this.templates.length > 0) {
      this._spawnInitialTraffic(10);
    }
  }

  _spawnInitialTraffic(count) {
    const segPool = ROAD_SEGMENTS.filter((s) => s.from !== 'D_EURO' && s.to !== 'D_EURO');
    for (let i = 0; i < count; i++) {
      const seg = segPool[i % segPool.length];
      const reverseDir = i % 2 === 1;
      const fromId = reverseDir ? seg.to : seg.from;
      const toId = reverseDir ? seg.from : seg.to;
      const tpl = this.templates[i % this.templates.length];
      const speed = 12.5 + (i % 4) * 1.4; // 45 - 60 km/h varied cruising speeds
      this.vehicles.push(new AIVehicle(this.scene, this.adj, fromId, toId, tpl, speed));
    }
  }

  update(dt, worldBuilder, playerPhysics) {
    for (const v of this.vehicles) {
      v.update(dt, worldBuilder, playerPhysics, this.vehicles);
    }
  }
}
