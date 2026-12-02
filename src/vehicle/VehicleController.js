import { TruckMeshBuilder } from './TruckMeshBuilder.js';
import { TrailerMeshBuilder } from './TrailerMeshBuilder.js';
import { WheelDustSystem } from './WheelDustSystem.js';
import { PLAYER_SPAWN } from '../world/MapData.js';

const FORWARD_GEARS = [
  { name: 'D1', ratio: 1.55, minKmh: 0,  maxKmh: 16 },
  { name: 'D2', ratio: 1.28, minKmh: 12, maxKmh: 30 },
  { name: 'D3', ratio: 1.05, minKmh: 24, maxKmh: 46 },
  { name: 'D4', ratio: 0.88, minKmh: 40, maxKmh: 65 },
  { name: 'D5', ratio: 0.74, minKmh: 58, maxKmh: 84 },
  { name: 'D6', ratio: 0.62, minKmh: 76, maxKmh: 105 }
];

export class VehicleController {
  constructor(scene, physics, saveSystem, audioEngine, assets = {}) {
    this.scene = scene;
    this.physics = physics;
    this.save = saveSystem;
    this.audio = audioEngine;
    this.assets = assets;

    this.truckRig = TruckMeshBuilder.build(this.save.data.truckColor, this.assets.truckGltf);
    this.scene.add(this.truckRig.group);
    this.physics.setTractorPose(
      this.save.data.posX ?? PLAYER_SPAWN.x,
      this.save.data.posZ ?? PLAYER_SPAWN.z,
      this.save.data.yaw ?? PLAYER_SPAWN.yaw
    );

    this.wheelDust = new WheelDustSystem(scene);
    this.trailerRig = null;

    // Vehicle operational states
    this.engineOn = true;
    this.handbrake = false;
    this.lightsOn = false;
    this.wipersOn = false;
    this.wiperPhase = 0;

    this.signalLeft = false;
    this.signalRight = false;
    this.blinkerTimer = 0;
    this.blinkerLit = false;

    this.cruiseControl = false;
    this.cruiseTargetKmh = 0;

    // Transmission
    this.manualMode = false;
    this.gearMode = 'D';
    this.gearIndex = 0;
    this.rpm = 650;

    // Cargo damage for active job
    this.cargoDamage = 0;
    this.collisionCooldown = 0;
    this.distanceAccumulatorM = 0;

    this._syncMeshes();
  }

  getSpecs() {
    const up = this.save.data.upgrades;
    const dmgPenalty = 1.0 - (this.save.data.truckDamage / 100) * 0.42;
    return {
      engineHp: 420 + (up.engine - 1) * 110,
      engineForce: (74000 + (up.engine - 1) * 16000) * dmgPenalty,
      maxSpeedMs: (86 + (up.gearbox - 1) * 9) / 3.6,
      fuelCapacityL: 600 + (up.fuelTank - 1) * 300,
      brakeForce: 115000 + (up.brakes - 1) * 22000
    };
  }

  getSpeedKmh() {
    return Math.abs(this.physics.speed) * 3.6;
  }

  getCurrentGearLabel() {
    if (this.gearMode === 'N') return 'N';
    if (this.gearMode === 'R') return 'R';
    return FORWARD_GEARS[this.gearIndex].name;
  }

  setPaintColor(hex) {
    this.save.data.truckColor = hex;
    this.truckRig.setPaintColor(hex);
    this.save.save();
  }

  setFirstPersonMode(active) {
    if (this.truckRig && this.truckRig.setFirstPersonMode) {
      this.truckRig.setFirstPersonMode(active);
    }
  }

  resetToSpawn() {
    this.removeJobTrailer();
    this.physics.setTractorPose(PLAYER_SPAWN.x, PLAYER_SPAWN.z, PLAYER_SPAWN.yaw);
    this.engineOn = true;
    this.handbrake = false;
    this.cruiseControl = false;
    this.gearMode = 'D';
    this.gearIndex = 0;
    this.cargoDamage = 0;
    this.truckRig.setPaintColor(this.save.data.truckColor);
    this._syncMeshes();
  }

  teleportToGasStation(poi) {
    // Safely uncouple trailer if attached to avoid clipping canopy pillars, then place truck cleanly in fuel lane
    if (this.physics.trailer && this.physics.trailer.coupled) {
      this.physics.uncouple();
      if (this.trailerRig) this.trailerRig.setLandingGear(true);
    }
    const targetYaw = poi.yaw === Math.PI ? Math.PI / 2 : -Math.PI / 2;
    this.physics.setTractorPose(poi.x, poi.z, targetYaw);
    this.engineOn = true;
    this.handbrake = false;
    this.cruiseControl = false;
    this.gearMode = 'D';
    this.gearIndex = 0;
    this._syncMeshes();
  }

  toggleEngine() {
    if (!this.engineOn && this.save.data.fuel <= 0.1) {
      return { ok: false, msg: 'Hết nhiên liệu! Không thể khởi động động cơ.' };
    }
    this.engineOn = !this.engineOn;
    if (this.engineOn) {
      this.audio.playStarter();
      return { ok: true, msg: 'Động cơ đã khởi động.' };
    } else {
      this.cruiseControl = false;
      return { ok: true, msg: 'Đã tắt động cơ.' };
    }
  }

  toggleHandbrake() {
    this.handbrake = !this.handbrake;
    this.cruiseControl = false;
    this.audio.playAirBrakeHiss();
    return this.handbrake;
  }

  toggleLights() {
    this.lightsOn = !this.lightsOn;
    return this.lightsOn;
  }

  toggleWipers() {
    this.wipersOn = !this.wipersOn;
    return this.wipersOn;
  }

  toggleSignal(side) {
    if (side === 'left') {
      this.signalLeft = !this.signalLeft;
      if (this.signalLeft) this.signalRight = false;
    } else {
      this.signalRight = !this.signalRight;
      if (this.signalRight) this.signalLeft = false;
    }
  }

  toggleCruise() {
    const kmh = this.getSpeedKmh();
    if (this.cruiseControl) {
      this.cruiseControl = false;
      return { active: false };
    }
    if (this.engineOn && this.gearMode === 'D' && kmh >= 20 && !this.handbrake) {
      this.cruiseControl = true;
      this.cruiseTargetKmh = Math.round(kmh);
      return { active: true, target: this.cruiseTargetKmh };
    }
    return { active: false };
  }

  toggleManualMode() {
    this.manualMode = !this.manualMode;
    return this.manualMode;
  }

  shiftUp() {
    if (!this.manualMode) return;
    if (this.gearMode === 'R') this.gearMode = 'N';
    else if (this.gearMode === 'N') { this.gearMode = 'D'; this.gearIndex = 0; }
    else if (this.gearIndex < FORWARD_GEARS.length - 1) this.gearIndex++;
  }

  shiftDown() {
    if (!this.manualMode) return;
    if (this.gearMode === 'D' && this.gearIndex > 0) this.gearIndex--;
    else if (this.gearMode === 'D' && this.gearIndex === 0) this.gearMode = 'N';
    else if (this.gearMode === 'N') this.gearMode = 'R';
  }

  spawnJobTrailer(bay, category, cargoMassKg, colorHex) {
    this.removeJobTrailer();
    this.cargoDamage = 0;
    this.trailerRig = TrailerMeshBuilder.build(category, colorHex, this.assets.trailerGltf);
    this.trailerRig.setLandingGear(true);
    this.scene.add(this.trailerRig.group);
    this.physics.spawnTrailer(bay.x, bay.z, bay.yaw, cargoMassKg);
    this._syncMeshes();
  }

  removeJobTrailer() {
    if (this.trailerRig) {
      this.scene.remove(this.trailerRig.group);
      this.trailerRig = null;
    }
    this.physics.clearTrailer();
  }

  tryCoupleOrUncouple() {
    if (!this.physics.trailer) {
      return { changed: false, msg: 'Không có rơ-moóc nào trong chuyến hàng hiện tại.' };
    }
    if (this.physics.trailer.coupled) {
      if (Math.abs(this.physics.speed) > 1.5) {
        return { changed: false, msg: 'Hãy dừng xe trước khi tháo rơ-moóc!' };
      }
      this.physics.uncouple();
      if (this.trailerRig) this.trailerRig.setLandingGear(true);
      this.audio.playCouplingClunk();
      return { changed: true, coupled: false, msg: 'Đã tháo khớp nối rơ-moóc.' };
    } else {
      const check = this.physics.canCouple();
      if (check.ok) {
        this.physics.couple();
        if (this.trailerRig) this.trailerRig.setLandingGear(false);
        this.audio.playCouplingClunk();
        return { changed: true, coupled: true, msg: 'Đã móc rơ-moóc thành công! Theo GPS tới điểm giao.' };
      } else {
        return {
          changed: false,
          msg: `Lùi đầu kéo sát đầu rơ-moóc hơn (khoảng cách: ${check.dist.toFixed(1)}m).`
        };
      }
    }
  }

  update(dt, input, trafficVehicles, gripMultiplier, activeJob, onCollisionCallback, isRain = false) {
    const specs = this.getSpecs();
    if (this.collisionCooldown > 0) this.collisionCooldown -= dt;

    let throttle = input.throttle;
    let brake = input.brake;

    if (brake > 0 || input.engineBrake || this.handbrake) {
      this.cruiseControl = false;
    }

    const speedKmh = this.getSpeedKmh();
    if (!this.manualMode) {
      if (this.gearMode === 'D') {
        if (brake > 0 && this.physics.speed <= 0.25 && throttle === 0) {
          this.gearMode = 'R';
          throttle = brake;
          brake = 0;
        } else {
          for (let i = FORWARD_GEARS.length - 1; i >= 0; i--) {
            if (speedKmh >= FORWARD_GEARS[i].minKmh) {
              this.gearIndex = i;
              break;
            }
          }
        }
      } else if (this.gearMode === 'R') {
        if (throttle > 0 && this.physics.speed >= -0.25) {
          this.gearMode = 'D';
          this.gearIndex = 0;
        } else if (throttle > 0 && this.physics.speed < -0.25) {
          brake = throttle;
          throttle = 0;
        } else if (brake > 0) {
          throttle = brake;
          brake = 0;
        }
      } else {
        if (throttle > 0) { this.gearMode = 'D'; this.gearIndex = 0; }
        else if (brake > 0) { this.gearMode = 'R'; throttle = brake; brake = 0; }
      }
    }

    if (this.cruiseControl && this.gearMode === 'D' && this.engineOn) {
      const err = this.cruiseTargetKmh - speedKmh;
      if (err > 0.5) throttle = Math.max(throttle, Math.min(1, err * 0.14));
    }

    if (this.save.data.fuel <= 0) {
      this.save.data.fuel = 0;
      this.engineOn = false;
    }

    let gearRatio = 0;
    if (this.gearMode === 'D') gearRatio = FORWARD_GEARS[this.gearIndex].ratio;
    else if (this.gearMode === 'R') gearRatio = -1.35;

    const collision = this.physics.step(
      dt,
      {
        throttle,
        brake,
        steerInput: input.steer,
        handbrake: this.handbrake,
        engineBrake: input.engineBrake,
        engineOn: this.engineOn,
        gearRatio,
        maxSpeedMs: specs.maxSpeedMs
      },
      specs,
      trafficVehicles,
      gripMultiplier
    );

    if (collision && collision.impactSpeed > 2.2 && this.collisionCooldown <= 0) {
      this.collisionCooldown = 0.7;
      const severity = Math.min(1, (collision.impactSpeed - 1.5) / 14);
      const truckDmg = Math.max(1.5, severity * 14);
      this.save.data.truckDamage = Math.min(100, this.save.data.truckDamage + truckDmg);

      if (activeJob && this.physics.trailer && this.physics.trailer.coupled) {
        const cargoMult = activeJob.category === 'fragile' ? 2.4 : activeJob.category === 'hazmat' ? 1.8 : 1.0;
        this.cargoDamage = Math.min(100, this.cargoDamage + truckDmg * cargoMult);
      }

      this.audio.playCrash(severity);
      if (onCollisionCallback) onCollisionCallback(collision);
    }

    if (!this.engineOn) {
      this.rpm += (0 - this.rpm) * Math.min(1, 5 * dt);
    } else {
      const g = FORWARD_GEARS[this.gearIndex];
      const gearFrac = this.gearMode === 'D'
        ? Math.max(0, Math.min(1, (speedKmh - g.minKmh * 0.6) / Math.max(10, g.maxKmh - g.minKmh * 0.6)))
        : Math.min(1, speedKmh / 28);
      const targetRpm = 640 + gearFrac * 1450 + throttle * 260;
      this.rpm += (targetRpm - this.rpm) * Math.min(1, 7 * dt);
    }

    const distStep = Math.abs(this.physics.speed) * dt;
    this.distanceAccumulatorM += distStep;
    if (this.distanceAccumulatorM >= 100) {
      this.save.data.totalDistanceKm += this.distanceAccumulatorM / 1000;
      this.distanceAccumulatorM = 0;
    }

    if (this.engineOn) {
      const loadMult = (this.physics.trailer && this.physics.trailer.coupled)
        ? 1.0 + (this.physics.trailer.cargoMassKg / 28000) * 0.65
        : 0.7;
      const fuelBurnL = (0.012 + throttle * 0.11 * loadMult) * dt;
      const fuelPctBurn = (fuelBurnL / specs.fuelCapacityL) * 100 * 14;
      this.save.data.fuel = Math.max(0, this.save.data.fuel - fuelPctBurn);

      if (speedKmh > 5) {
        this.save.data.fatigue = Math.min(100, this.save.data.fatigue + dt * 0.085);
      }
    }

    this.blinkerTimer += dt;
    if (this.blinkerTimer >= 0.42) {
      this.blinkerTimer = 0;
      this.blinkerLit = !this.blinkerLit;
    }

    if (this.wipersOn) {
      this.wiperPhase += dt * 4.2;
      const swing = Math.sin(this.wiperPhase) * 0.65;
      for (const w of this.truckRig.wipers) w.rotation.z = swing;
    } else {
      for (const w of this.truckRig.wipers) w.rotation.z *= 0.85;
    }

    this.truckRig.headBeam.intensity = this.lightsOn ? 5.5 : 0;
    this.truckRig.headlightMat.color.setHex(this.lightsOn ? 0xfef9c3 : 0x94a3b8);

    const brakeColor = (brake > 0.05 || this.handbrake) ? 0xff2222 : 0x6b1414;
    this.truckRig.brakeMat.color.setHex(brakeColor);

    const leftColor = (this.signalLeft && this.blinkerLit) ? 0xffa500 : 0x5c3410;
    const rightColor = (this.signalRight && this.blinkerLit) ? 0xffa500 : 0x5c3410;
    this.truckRig.leftSigMat.color.setHex(leftColor);
    this.truckRig.rightSigMat.color.setHex(rightColor);

    if (this.trailerRig && this.physics.trailer && this.physics.trailer.coupled) {
      this.trailerRig.brakeMat.color.setHex(brakeColor);
      this.trailerRig.leftSigMat.color.setHex(leftColor);
      this.trailerRig.rightSigMat.color.setHex(rightColor);
    }

    this.audio.update(dt, {
      engineOn: this.engineOn,
      rpm: this.rpm,
      throttle,
      isReversing: this.gearMode === 'R' && this.physics.speed < -0.2,
      blinkerOn: this.signalLeft || this.signalRight
    });

    // Update wheel dust / spray particles when speed > 10 km/h
    this.wheelDust.update(dt, this.physics, isRain);

    this._syncMeshes();
  }

  _syncMeshes() {
    const p = this.physics;
    this.truckRig.group.position.set(p.x, p.y, p.z);
    this.truckRig.group.rotation.set(p.pitch, p.yaw, 0, 'YXZ');

    for (const pivot of this.truckRig.frontWheelPivots) {
      pivot.rotation.y = p.steerAngle;
    }
    const spinSign = this.truckRig.wheelSpinSign ?? -1;
    for (const w of this.truckRig.spinningWheels) {
      w.rotation.x = spinSign * p.wheelSpin;
    }
    this.truckRig.steeringPivot.rotation.z = p.steerAngle * 3.8;

    if (this.trailerRig && p.trailer) {
      const tr = p.trailer;
      this.trailerRig.group.position.set(tr.x, tr.y, tr.z);
      this.trailerRig.group.rotation.set(tr.pitch, tr.yaw, 0, 'YXZ');
      for (const w of this.trailerRig.spinningWheels) {
        w.rotation.x = -tr.wheelSpin;
      }
    }
  }
}
