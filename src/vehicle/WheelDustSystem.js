import * as THREE from 'three';

/**
 * Lightweight GPU-friendly wheel dust / road spray particle system.
 * Emits soft fading dust clouds behind rear tractor & trailer wheels when speed > 10 km/h.
 */
export class WheelDustSystem {
  constructor(scene, maxParticles = 180) {
    this.maxParticles = maxParticles;
    this.particles = [];
    this.emitAccum = 0;

    this.positions = new Float32Array(maxParticles * 3);
    this.colors = new Float32Array(maxParticles * 3);

    for (let i = 0; i < maxParticles; i++) {
      this.particles.push({
        alive: false,
        x: 0, y: -50, z: 0,
        vx: 0, vy: 0, vz: 0,
        age: 0,
        life: 1
      });
      this.positions[i * 3 + 1] = -50;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));

    const spriteTex = this._createSoftPuffTexture();
    this.material = new THREE.PointsMaterial({
      size: 2.35,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      sizeAttenuation: true
    });

    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.cursor = 0;
  }

  _createSoftPuffTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.45)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }

  _spawn(x, y, z, vx, vy, vz, life) {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxParticles;
    p.alive = true;
    p.x = x;
    p.y = y;
    p.z = z;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.age = 0;
    p.life = life;
  }

  update(dt, physics, isRain = false) {
    const speedKmh = Math.abs(physics.speed) * 3.6;

    // Emit behind rear wheels when speed > 10 km/h
    if (speedKmh > 10) {
      const rate = Math.min(58, 10 + (speedKmh - 10) * 0.72);
      this.emitAccum += dt * rate;

      const fx = -Math.sin(physics.yaw);
      const fz = -Math.cos(physics.yaw);
      const rx = Math.cos(physics.yaw);
      const rz = -Math.sin(physics.yaw);
      const backDir = Math.sign(physics.speed) || 1;

      while (this.emitAccum >= 1) {
        this.emitAccum -= 1;

        // Emit from left & right rear tractor wheels
        const side = Math.random() < 0.5 ? -1.1 : 1.1;
        const wx = physics.x + rx * side - fx * (2.35 * backDir) + (Math.random() - 0.5) * 0.35;
        const wz = physics.z + rz * side - fz * (2.35 * backDir) + (Math.random() - 0.5) * 0.35;
        const wy = physics.y + 0.32 + Math.random() * 0.2;

        this._spawn(
          wx, wy, wz,
          -fx * backDir * (1.2 + Math.random() * 1.4) + (Math.random() - 0.5) * 0.9,
          0.65 + Math.random() * 0.9,
          -fz * backDir * (1.2 + Math.random() * 1.4) + (Math.random() - 0.5) * 0.9,
          0.65 + Math.random() * 0.55
        );

        // Also emit from coupled trailer rear tandem axles
        if (physics.trailer && physics.trailer.coupled && Math.random() < 0.75) {
          const tr = physics.trailer;
          const tfx = -Math.sin(tr.yaw);
          const tfz = -Math.cos(tr.yaw);
          const trx = Math.cos(tr.yaw);
          const trz = -Math.sin(tr.yaw);
          const tSide = Math.random() < 0.5 ? -1.1 : 1.1;

          this._spawn(
            tr.x + trx * tSide - tfx * 4.5,
            tr.y + 0.34,
            tr.z + trz * tSide - tfz * 4.5,
            -tfx * (1.0 + Math.random() * 1.2) + (Math.random() - 0.5) * 0.8,
            0.75 + Math.random() * 0.8,
            -tfz * (1.0 + Math.random() * 1.2) + (Math.random() - 0.5) * 0.8,
            0.75 + Math.random() * 0.6
          );
        }
      }
    }

    // Color palette: warm sunlit dust vs cool rain spray
    const baseR = isRain ? 0.84 : 0.76;
    const baseG = isRain ? 0.89 : 0.70;
    const baseB = isRain ? 0.95 : 0.58;

    const posArr = this.positions;
    const colArr = this.colors;

    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.particles[i];
      if (!p.alive) continue;

      p.age += dt;
      if (p.age >= p.life) {
        p.alive = false;
        posArr[i * 3 + 1] = -50;
        continue;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.vx *= 0.95;
      p.vz *= 0.95;
      p.vy *= 0.97;

      const fade = 1 - p.age / p.life;
      posArr[i * 3] = p.x;
      posArr[i * 3 + 1] = p.y;
      posArr[i * 3 + 2] = p.z;

      colArr[i * 3] = baseR * fade;
      colArr[i * 3 + 1] = baseG * fade;
      colArr[i * 3 + 2] = baseB * fade;
    }

    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.color.needsUpdate = true;
  }
}
