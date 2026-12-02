import { PLAYER_SPAWN } from '../world/MapData.js';

const SAVE_KEY = 'eurohaul_3d_save_v2';

export const DEFAULT_SAVE = {
  money: 5000,
  xp: 0,
  level: 1,
  completedJobs: 0,
  totalDistanceKm: 0,
  truckColor: '#1d4ed8',
  upgrades: {
    engine: 1,
    gearbox: 1,
    fuelTank: 1,
    brakes: 1
  },
  fuel: 100,
  fatigue: 0,
  truckDamage: 0,
  posX: PLAYER_SPAWN.x,
  posZ: PLAYER_SPAWN.z,
  yaw: PLAYER_SPAWN.yaw
};

export class SaveSystem {
  constructor() {
    this.data = this.load();
  }

  hasSave() {
    try {
      return localStorage.getItem(SAVE_KEY) !== null;
    } catch {
      return false;
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return structuredClone(DEFAULT_SAVE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_SAVE),
        ...parsed,
        upgrades: {
          ...DEFAULT_SAVE.upgrades,
          ...(parsed.upgrades || {})
        }
      };
    } catch {
      return structuredClone(DEFAULT_SAVE);
    }
  }

  save(physics = null) {
    if (physics) {
      this.data.posX = Number(physics.x.toFixed(2));
      this.data.posZ = Number(physics.z.toFixed(2));
      this.data.yaw = Number(physics.yaw.toFixed(4));
    }
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
    } catch {
      // ignore storage quota errors
    }
  }

  reset() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      // ignore
    }
    this.data = structuredClone(DEFAULT_SAVE);
    this.save();
  }

  getXpForNextLevel(level = this.data.level) {
    return 500 + (level - 1) * 350;
  }

  addXp(amount) {
    this.data.xp += Math.round(amount);
    let leveledUp = false;
    while (this.data.xp >= this.getXpForNextLevel(this.data.level)) {
      this.data.xp -= this.getXpForNextLevel(this.data.level);
      this.data.level += 1;
      leveledUp = true;
    }
    this.save();
    return leveledUp;
  }

  addMoney(amount) {
    this.data.money = Math.max(0, Math.round(this.data.money + amount));
    this.save();
  }
}
