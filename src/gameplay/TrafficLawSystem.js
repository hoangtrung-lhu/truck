import { SPEED_CAMERAS } from '../world/MapData.js';

export class TrafficLawSystem {
  constructor(saveSystem, audioEngine, onFineCallback) {
    this.save = saveSystem;
    this.audio = audioEngine;
    this.onFine = onFineCallback;

    this.cooldowns = {
      speed: 0,
      redLight: 0,
      headlights: 0,
      crash: 0
    };
    this.nightNoLightTimer = 0;
  }

  _issueFine(type, amount, reason, cooldownSec) {
    if (this.cooldowns[type] > 0) return;
    this.cooldowns[type] = cooldownSec;
    this.save.addMoney(-amount);
    this.audio.playFine();
    if (this.onFine) {
      this.onFine(`🚨 Phạt $${amount}: ${reason}`);
    }
  }

  notifyTrafficCollision() {
    this._issueFine('crash', 500, 'Gây va chạm với phương tiện giao thông!', 6);
  }

  update(dt, vehicle, physics, worldBuilder, environment) {
    for (const k of Object.keys(this.cooldowns)) {
      if (this.cooldowns[k] > 0) this.cooldowns[k] -= dt;
    }

    const speedKmh = vehicle.getSpeedKmh();

    // 1. Speed Cameras
    if (this.cooldowns.speed <= 0) {
      for (const cam of SPEED_CAMERAS) {
        const dist = Math.hypot(physics.x - cam.x, physics.z - cam.z);
        if (dist < 15 && speedKmh > cam.limit + 8) {
          this._issueFine(
            'speed',
            350,
            `Chạy quá tốc độ (${Math.round(speedKmh)}/${cam.limit} km/h) qua camera phạt nguội!`,
            12
          );
          break;
        }
      }
    }

    // 2. Red-Light Violation at Traffic-Light Intersections
    if (this.cooldowns.redLight <= 0 && speedKmh > 14) {
      const fx = -Math.sin(physics.yaw);
      const fz = -Math.cos(physics.yaw);
      const travelAxis = Math.abs(fz) > Math.abs(fx) ? 'ns' : 'ew';

      for (const tl of worldBuilder.trafficLights) {
        const dist = Math.hypot(physics.x - tl.x, physics.z - tl.z);
        if (dist < 7.5) {
          const state = travelAxis === 'ns' ? tl.nsState : tl.ewState;
          if (state === 'red') {
            this._issueFine('redLight', 400, 'Vượt đèn đỏ tại ngã tư!', 10);
            break;
          }
        }
      }
    }

    // 3. Headlights Off at Night
    if (environment.isNight() && speedKmh > 18 && !vehicle.lightsOn) {
      this.nightNoLightTimer += dt;
      if (this.nightNoLightTimer > 5.0) {
        this.nightNoLightTimer = 0;
        this._issueFine('headlights', 200, 'Không bật đèn chiếu sáng [L] khi lái ban đêm!', 18);
      }
    } else {
      this.nightNoLightTimer = 0;
    }
  }
}
