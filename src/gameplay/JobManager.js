import { DEPOTS } from '../world/MapData.js';

const CARGO_TEMPLATES = [
  { name: 'Container Hàng Tiêu Dùng', category: 'standard', tag: 'Hàng thường', massKg: 12500, color: '#2563eb', payMult: 1.0, minLevel: 1 },
  { name: 'Gỗ Xẻ Công Nghiệp', category: 'standard', tag: 'Hàng thường', massKg: 15000, color: '#b45309', payMult: 1.08, minLevel: 1 },
  { name: 'Kính Xây Dựng & Gốm Sứ', category: 'fragile', tag: 'Dễ vỡ', massKg: 11000, color: '#f59e0b', payMult: 1.38, minLevel: 1 },
  { name: 'Linh Kiện Điện Tử Cao Cấp', category: 'fragile', tag: 'Dễ vỡ', massKg: 9500, color: '#0ea5e9', payMult: 1.45, minLevel: 1 },
  { name: 'Máy Biến Áp Công Nghiệp', category: 'heavy', tag: 'Hàng nặng', massKg: 27000, color: '#9333ea', payMult: 1.55, minLevel: 1 },
  { name: 'Xăng Dầu & Hóa Chất (ADR)', category: 'hazmat', tag: 'Nguy hiểm', massKg: 21500, color: '#dc2626', payMult: 1.72, minLevel: 1 }
];

function angleDiffMinimal(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d);
}

export class JobManager {
  constructor(saveSystem, vehicleController, gpsRouter, audioEngine) {
    this.save = saveSystem;
    this.vehicle = vehicleController;
    this.gps = gpsRouter;
    this.audio = audioEngine;

    this.availableJobs = [];
    this.activeJob = null; // { ...job, phase: 'pickup' | 'delivering', timeLeftSec }
    this.refreshMarket();
  }

  refreshMarket() {
    this.availableJobs = [];
    const pairs = [
      ['eurologix', 'baltic_port'],
      ['eurologix', 'nordic_timber'],
      ['eurologix', 'alpine_fuel'],
      ['nordic_timber', 'baltic_port'],
      ['baltic_port', 'alpine_fuel'],
      ['alpine_fuel', 'eurologix']
    ];

    for (let i = 0; i < pairs.length; i++) {
      const [fromId, toId] = pairs[i];
      const fromDepot = DEPOTS.find((d) => d.id === fromId);
      const toDepot = DEPOTS.find((d) => d.id === toId);
      const tpl = CARGO_TEMPLATES[i % CARGO_TEMPLATES.length];

      const route = this.gps.computeRoute(
        fromDepot.bay.x, fromDepot.bay.z,
        toDepot.bay.x, toDepot.bay.z,
        toDepot.accessNode
      );
      const km = Math.max(2.8, Number(route.displayKm.toFixed(1)));
      const levelBonus = 1 + (this.save.data.level - 1) * 0.12;
      const basePay = Math.round((850 + km * 260) * tpl.payMult * levelBonus);
      const baseXp = Math.round((140 + km * 35) * tpl.payMult);
      const deadlineSec = Math.round(route.etaSec * 2.8 + 90);

      this.availableJobs.push({
        id: `job_${Date.now()}_${i}`,
        name: tpl.name,
        category: tpl.category,
        tag: tpl.tag,
        massKg: tpl.massKg,
        color: tpl.color,
        fromDepot,
        toDepot,
        distanceKm: km,
        basePay,
        baseXp,
        deadlineSec
      });
    }
  }

  acceptJob(jobId) {
    const job = this.availableJobs.find((j) => j.id === jobId);
    if (!job) return null;

    this.activeJob = {
      ...job,
      phase: 'pickup',
      timeLeftSec: job.deadlineSec
    };

    // Spawn the job trailer in the pickup depot bay
    this.vehicle.spawnJobTrailer(
      job.fromDepot.bay,
      job.category,
      job.massKg,
      job.color
    );

    return this.activeJob;
  }

  cancelJob() {
    this.activeJob = null;
    this.vehicle.removeJobTrailer();
  }

  getActiveTarget() {
    if (!this.activeJob) return null;
    if (this.activeJob.phase === 'pickup') {
      return {
        label: `Nhận rơ-moóc: ${this.activeJob.fromDepot.shortName}`,
        x: this.activeJob.fromDepot.bay.x,
        z: this.activeJob.fromDepot.bay.z,
        nodeId: this.activeJob.fromDepot.accessNode
      };
    }
    return {
      label: `Giao hàng: ${this.activeJob.toDepot.shortName}`,
      x: this.activeJob.toDepot.bay.x,
      z: this.activeJob.toDepot.bay.z,
      nodeId: this.activeJob.toDepot.accessNode
    };
  }

  /**
   * Evaluates drop-off bay alignment when in 'delivering' phase.
   */
  getDropoffStatus(physics) {
    if (!this.activeJob || this.activeJob.phase !== 'delivering' || !physics.trailer) {
      return { inYard: false, aligned: false, dist: Infinity };
    }
    const depot = this.activeJob.toDepot;
    const tr = physics.trailer;
    const inYard = (
      physics.x >= depot.yard.minX - 6 && physics.x <= depot.yard.maxX + 6 &&
      physics.z >= depot.yard.minZ - 6 && physics.z <= depot.yard.maxZ + 6
    );
    const dist = Math.hypot(tr.x - depot.bay.x, tr.z - depot.bay.z);
    // Allow matching bay heading OR 180 deg opposite so either pull-in or reverse-in works cleanly
    const diffSame = angleDiffMinimal(tr.yaw, depot.bay.yaw);
    const diffOpp = angleDiffMinimal(tr.yaw, depot.bay.yaw + Math.PI);
    const angleOk = Math.min(diffSame, diffOpp) < 0.45; // ~26 degrees tolerance
    const aligned = dist < 3.6 && angleOk && Math.abs(physics.speed) < 1.2;

    return { inYard, aligned, dist };
  }

  update(dt, physics, worldBuilder) {
    if (!this.activeJob) {
      worldBuilder.setParkingZone(null, false);
      worldBuilder.setPickupBeacon(0, 0, false);
      return;
    }

    this.activeJob.timeLeftSec = Math.max(0, this.activeJob.timeLeftSec - dt);

    // Transition pickup -> delivering as soon as trailer is coupled
    if (this.activeJob.phase === 'pickup') {
      if (physics.trailer && physics.trailer.coupled) {
        this.activeJob.phase = 'delivering';
        worldBuilder.setPickupBeacon(0, 0, false);
      } else {
        worldBuilder.setPickupBeacon(
          this.activeJob.fromDepot.bay.x,
          this.activeJob.fromDepot.bay.z,
          true
        );
        worldBuilder.setParkingZone(null, false);
      }
    } else if (this.activeJob.phase === 'delivering') {
      const status = this.getDropoffStatus(physics);
      worldBuilder.setParkingZone(this.activeJob.toDepot.bay, true, status.aligned);
      worldBuilder.setPickupBeacon(0, 0, false);
    }
  }

  completeDelivery(manualParked = true) {
    if (!this.activeJob) return null;
    const job = this.activeJob;
    const cargoDmg = Math.round(this.vehicle.cargoDamage);
    const dmgPenaltyPct = job.category === 'fragile' ? cargoDmg * 1.4 : cargoDmg * 0.85;
    const damagePenalty = Math.round(job.basePay * Math.min(0.75, dmgPenaltyPct / 100));
    const latePenalty = job.timeLeftSec <= 0 ? Math.round(job.basePay * 0.2) : 0;
    const parkingXpBonus = manualParked ? 150 : 0;
    const parkingCashBonus = manualParked ? 250 : 0;

    const totalPay = Math.max(200, job.basePay + parkingCashBonus - damagePenalty - latePenalty);
    const totalXp = Math.max(50, job.baseXp + parkingXpBonus - Math.round(cargoDmg * 1.2));

    this.save.addMoney(totalPay);
    const leveledUp = this.save.addXp(totalXp);
    this.save.data.completedJobs += 1;
    this.save.save();

    this.vehicle.removeJobTrailer();
    this.activeJob = null;
    this.refreshMarket();
    this.audio.playSuccess();

    return {
      jobName: job.name,
      route: `${job.fromDepot.shortName} → ${job.toDepot.shortName}`,
      distanceKm: job.distanceKm,
      basePay: job.basePay,
      parkingCashBonus,
      parkingXpBonus,
      damagePenalty,
      latePenalty,
      cargoDmg,
      totalPay,
      totalXp,
      manualParked,
      leveledUp,
      newLevel: this.save.data.level
    };
  }
}
