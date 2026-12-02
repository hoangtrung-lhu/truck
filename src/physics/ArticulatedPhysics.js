import { getTerrainHeight, getTerrainSlope } from '../world/MapData.js';

function normalizeAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Deterministic Articulated Tractor-Trailer Physics Engine.
 * Coordinate convention (matching Three.js Y-up right-handed):
 * - Local forward = (0, 0, -1) -> World forward = (-sin(yaw), 0, -cos(yaw))
 * - Local right   = (1, 0, 0)  -> World right   = (cos(yaw), 0, -sin(yaw))
 * - Turning LEFT increases yaw (+), turning RIGHT decreases yaw (-).
 */
export class ArticulatedPhysics {
  constructor(collisionWorld) {
    this.collisionWorld = collisionWorld;

    // Tractor geometry constants
    this.wheelbase = 3.85;       // Front steer axle to rear drive midpoint
    this.hitchOffset = 1.7;      // Fifth-wheel behind tractor center (+Z local)
    this.maxSteerAngle = 0.64;   // ~36.6 degrees for nimble tight-yard maneuvering

    // Trailer geometry constants
    this.kingpinLocalZ = -4.6;   // Kingpin ahead of trailer center
    this.axleLocalZ = 4.15;      // Tandem rear axle behind trailer center
    this.trailerLength = this.axleLocalZ - this.kingpinLocalZ; // 8.75m
    this.maxArticulation = 1.38; // ~79 degrees jackknife mechanical stop

    // Tractor dynamic state
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.yaw = 0;
    this.pitch = 0;
    this.speed = 0; // m/s (positive forward, negative reverse)
    this.steerAngle = 0;
    this.wheelSpin = 0;

    // Trailer state (null when no job trailer in world)
    this.trailer = null; // { x, y, z, yaw, pitch, coupled, cargoMassKg, wheelSpin }
  }

  setTractorPose(x, z, yaw) {
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.y = getTerrainHeight(x, z);
    this.speed = 0;
    this.steerAngle = 0;
  }

  spawnTrailer(x, z, yaw, cargoMassKg = 12000) {
    this.trailer = {
      x,
      y: getTerrainHeight(x, z),
      z,
      yaw,
      pitch: 0,
      coupled: false,
      cargoMassKg,
      wheelSpin: 0
    };
  }

  clearTrailer() {
    this.trailer = null;
  }

  getFifthWheelWorldPos() {
    // Fifth wheel is at local +hitchOffset along +Z (behind tractor center)
    const bx = Math.sin(this.yaw);
    const bz = Math.cos(this.yaw);
    return {
      x: this.x + bx * this.hitchOffset,
      z: this.z + bz * this.hitchOffset
    };
  }

  getTrailerKingpinWorldPos() {
    if (!this.trailer) return null;
    // Kingpin is at local -4.6 along -Z (forward of trailer center)
    const fx = -Math.sin(this.trailer.yaw);
    const fz = -Math.cos(this.trailer.yaw);
    return {
      x: this.trailer.x + fx * Math.abs(this.kingpinLocalZ),
      z: this.trailer.z + fz * Math.abs(this.kingpinLocalZ)
    };
  }

  canCouple() {
    if (!this.trailer || this.trailer.coupled) return { ok: false, dist: Infinity, angleDiff: Math.PI };
    const fw = this.getFifthWheelWorldPos();
    const kp = this.getTrailerKingpinWorldPos();
    const dist = Math.hypot(fw.x - kp.x, fw.z - kp.z);
    const angleDiff = Math.abs(normalizeAngle(this.yaw - this.trailer.yaw));
    const ok = dist < 2.6 && angleDiff < 0.72 && Math.abs(this.speed) < 3.0;
    return { ok, dist, angleDiff };
  }

  couple() {
    if (!this.trailer) return false;
    this.trailer.coupled = true;
    this._snapTrailerToFifthWheel();
    return true;
  }

  uncouple() {
    if (!this.trailer) return false;
    this.trailer.coupled = false;
    return true;
  }

  _snapTrailerToFifthWheel() {
    if (!this.trailer) return;
    const fw = this.getFifthWheelWorldPos();
    const fx = -Math.sin(this.trailer.yaw);
    const fz = -Math.cos(this.trailer.yaw);
    this.trailer.x = fw.x - fx * Math.abs(this.kingpinLocalZ);
    this.trailer.z = fw.z - fz * Math.abs(this.kingpinLocalZ);
    this.trailer.y = getTerrainHeight(this.trailer.x, this.trailer.z);
  }

  /**
   * Fixed-timestep physics update.
   * Returns collision event { impactSpeed, tag } if hit occurred.
   */
  step(dt, controls, vehicleSpecs, trafficVehicles, gripMultiplier = 1.0) {
    const {
      throttle,
      brake,
      steerInput,
      handbrake,
      engineBrake,
      engineOn,
      gearRatio,       // >0 for D1..D6, <0 for R, 0 for N
      maxSpeedMs
    } = controls;

    // Total mass calculation (affects accel, braking, hill climbing!)
    const tractorMass = 8200;
    const trailerTotalMass = (this.trailer && this.trailer.coupled)
      ? (6800 + this.trailer.cargoMassKg)
      : 0;
    const totalMass = tractorMass + trailerTotalMass;

    // Steering smoothing (speed-sensitive steering angle for highway stability)
    const speedKmh = Math.abs(this.speed) * 3.6;
    const speedSteerScale = Math.max(0.32, 1.0 - speedKmh / 145);
    const targetSteer = steerInput * this.maxSteerAngle * speedSteerScale;
    const steerRate = steerInput !== 0 ? 2.6 : 3.8;
    this.steerAngle += (targetSteer - this.steerAngle) * Math.min(1, steerRate * dt);

    // Longitudinal Forces
    let driveForce = 0;
    if (engineOn && gearRatio !== 0 && throttle > 0) {
      const baseForce = vehicleSpecs.engineForce; // e.g. 68,000 N -> 115,000 N
      const speedRatio = Math.min(1, Math.abs(this.speed) / Math.max(4, maxSpeedMs));
      const torqueCurve = Math.max(0.28, 1.0 - 0.55 * speedRatio);
      driveForce = Math.sign(gearRatio) * throttle * baseForce * torqueCurve * Math.min(1.6, Math.abs(gearRatio));
    }

    // Road Grade Gravity Force (sin(grade) * m * g)
    const slope = getTerrainSlope(this.x, this.z, this.yaw);
    const gradeForce = -totalMass * 9.81 * slope;

    // Aerodynamic Drag + Rolling Resistance
    const dragForce = -0.5 * 1.225 * 6.8 * this.speed * Math.abs(this.speed);
    const rollForce = -Math.sign(this.speed) * totalMass * 0.0085 * 9.81;

    // Braking Force (Service Brake + Handbrake + Engine Retarder)
    let brakeForceMag = 0;
    if (handbrake) brakeForceMag += vehicleSpecs.brakeForce * 1.25;
    if (brake > 0) brakeForceMag += brake * vehicleSpecs.brakeForce;
    if (engineBrake && Math.abs(this.speed) > 1.5) brakeForceMag += 28000;
    brakeForceMag *= gripMultiplier;

    const netNonBrakeAccel = (driveForce + gradeForce + dragForce + (Math.abs(this.speed) > 0.05 ? rollForce : 0)) / totalMass;
    let nextSpeed = this.speed + netNonBrakeAccel * dt;

    // Apply brake deceleration opposing motion without reversing direction
    if (brakeForceMag > 0) {
      const brakeDecel = (brakeForceMag / totalMass) * dt;
      if (Math.abs(nextSpeed) <= brakeDecel) {
        nextSpeed = 0;
      } else {
        nextSpeed -= Math.sign(nextSpeed) * brakeDecel;
      }
    }

    // Clamp top speed / reverse speed
    if (gearRatio > 0 && nextSpeed > maxSpeedMs) nextSpeed = maxSpeedMs;
    if (gearRatio < 0 && nextSpeed < -9.5) nextSpeed = -9.5; // ~34 km/h max reverse

    // Dead-stop hold on gentle slopes when handbrake or brake pressed
    if ((handbrake || brake > 0.2) && Math.abs(nextSpeed) < 0.12 && Math.abs(throttle) < 0.05) {
      nextSpeed = 0;
    }

    this.speed = nextSpeed;

    // Ackermann Bicycle Steering Kinematics
    const prevX = this.x;
    const prevZ = this.z;
    const prevYaw = this.yaw;

    const angularVel = (this.speed / this.wheelbase) * Math.tan(this.steerAngle);
    this.yaw = normalizeAngle(this.yaw + angularVel * dt);

    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    this.x += fx * this.speed * dt;
    this.z += fz * this.speed * dt;
    this.y = getTerrainHeight(this.x, this.z);
    this.pitch = Math.atan(slope);
    this.wheelSpin += (this.speed * dt) / 0.52;

    // Articulated Fifth-Wheel Trailer Kinematics
    if (this.trailer && this.trailer.coupled) {
      // Compute exact hitch world velocity vector from previous step
      const prevHitchX = prevX + Math.sin(prevYaw) * this.hitchOffset;
      const prevHitchZ = prevZ + Math.cos(prevYaw) * this.hitchOffset;
      const curHitch = this.getFifthWheelWorldPos();

      const vhx = (curHitch.x - prevHitchX) / Math.max(dt, 0.0001);
      const vhz = (curHitch.z - prevHitchZ) / Math.max(dt, 0.0001);

      // Trailer right unit vector: (cos(yaw_tr), -sin(yaw_tr))
      const trRightX = Math.cos(this.trailer.yaw);
      const trRightZ = -Math.sin(this.trailer.yaw);
      const vLat = vhx * trRightX + vhz * trRightZ;

      const trailerOmega = -vLat / this.trailerLength;
      this.trailer.yaw = normalizeAngle(this.trailer.yaw + trailerOmega * dt);

      // Enforce physical jackknife articulation limit
      let relAngle = normalizeAngle(this.trailer.yaw - this.yaw);
      if (Math.abs(relAngle) > this.maxArticulation) {
        const clamped = Math.sign(relAngle) * this.maxArticulation;
        this.trailer.yaw = normalizeAngle(this.yaw + clamped);
        // Resistance slows reversing into jackknife
        this.speed *= 0.85;
      }

      this._snapTrailerToFifthWheel();
      const trSlope = getTerrainSlope(this.trailer.x, this.trailer.z, this.trailer.yaw);
      this.trailer.pitch = Math.atan(trSlope);
      this.trailer.wheelSpin += (this.speed * dt) / 0.5;
    }

    // Static & Dynamic Traffic Collisions
    let collisionEvent = null;
    const hitTractor = this._resolveTractorCollisions(trafficVehicles);
    if (hitTractor) collisionEvent = hitTractor;

    if (this.trailer && this.trailer.coupled) {
      const hitTrailer = this._resolveTrailerCollisions(trafficVehicles);
      if (hitTrailer && (!collisionEvent || hitTrailer.impactSpeed > collisionEvent.impactSpeed)) {
        collisionEvent = hitTrailer;
      }
    }

    return collisionEvent;
  }

  _resolveTractorCollisions(trafficVehicles) {
    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    const sampleOffsets = [-1.7, 1.4]; // Front & rear tractor bounding circles
    let maxImpact = 0;
    let hitTag = null;

    for (const off of sampleOffsets) {
      const sx = this.x + fx * off;
      const sz = this.z + fz * off;

      // Static buildings & bounds
      const res = this.collisionWorld.resolveCircle(sx, sz, 1.45);
      if (res.hit) {
        this.x += res.pushX;
        this.z += res.pushZ;
        maxImpact = Math.max(maxImpact, Math.abs(this.speed));
        hitTag = res.tag;
        this.speed *= -0.22;
      }

      // Dynamic AI traffic vehicles
      if (trafficVehicles) {
        for (const tv of trafficVehicles) {
          const dx = sx - tv.x;
          const dz = sz - tv.z;
          const minDist = 1.45 + tv.radius;
          const distSq = dx * dx + dz * dz;
          if (distSq < minDist * minDist && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const overlap = minDist - dist;
            this.x += (dx / dist) * overlap * 0.7;
            this.z += (dz / dist) * overlap * 0.7;
            maxImpact = Math.max(maxImpact, Math.abs(this.speed - tv.speed * 0.4));
            hitTag = 'traffic';
            this.speed *= -0.2;
            tv.notifyCollision();
          }
        }
      }
    }

    if (hitTag) {
      if (this.trailer && this.trailer.coupled) this._snapTrailerToFifthWheel();
      return { impactSpeed: maxImpact, tag: hitTag };
    }
    return null;
  }

  _resolveTrailerCollisions(trafficVehicles) {
    const fx = -Math.sin(this.trailer.yaw);
    const fz = -Math.cos(this.trailer.yaw);
    const sampleOffsets = [-3.6, 0.0, 3.8];
    let maxImpact = 0;
    let hitTag = null;

    for (const off of sampleOffsets) {
      const sx = this.trailer.x + fx * off;
      const sz = this.trailer.z + fz * off;

      const res = this.collisionWorld.resolveCircle(sx, sz, 1.38);
      if (res.hit) {
        this.x += res.pushX * 0.65;
        this.z += res.pushZ * 0.65;
        this._snapTrailerToFifthWheel();
        maxImpact = Math.max(maxImpact, Math.abs(this.speed));
        hitTag = res.tag;
        this.speed *= -0.15;
      }

      if (trafficVehicles) {
        for (const tv of trafficVehicles) {
          const dx = sx - tv.x;
          const dz = sz - tv.z;
          const minDist = 1.38 + tv.radius;
          const distSq = dx * dx + dz * dz;
          if (distSq < minDist * minDist && distSq > 0.0001) {
            maxImpact = Math.max(maxImpact, Math.abs(this.speed));
            hitTag = 'traffic';
            tv.notifyCollision();
          }
        }
      }
    }

    return hitTag ? { impactSpeed: maxImpact, tag: hitTag } : null;
  }
}
