import { GameEngine } from './core/GameEngine.js';
import { AssetManager } from './core/AssetManager.js';
import { SaveSystem } from './core/SaveSystem.js';
import { InputManager } from './core/InputManager.js';
import { AudioEngine } from './core/AudioEngine.js';
import { CameraController } from './core/CameraController.js';
import { CollisionWorld } from './physics/CollisionWorld.js';
import { ArticulatedPhysics } from './physics/ArticulatedPhysics.js';
import { EnvironmentSystem } from './world/EnvironmentSystem.js';
import { WorldBuilder } from './world/WorldBuilder.js';
import { UTILITY_POIS, getRoadInfoAt } from './world/MapData.js';
import { VehicleController } from './vehicle/VehicleController.js';
import { TrafficSystem } from './traffic/TrafficSystem.js';
import { GPSRouter } from './gameplay/GPSRouter.js';
import { TrafficLawSystem } from './gameplay/TrafficLawSystem.js';
import { JobManager } from './gameplay/JobManager.js';
import { GPSAdvisor } from './ui/GPSAdvisor.js';
import { HUDController } from './ui/HUDController.js';
import { ModalManager } from './ui/ModalManager.js';

class EuroHaulApp {
  constructor() {
    this.nearbyPoi = null;
    this.activeRoute = null;
    this.routeTimer = 0;
    this.autoSaveTimer = 0;
    this.lastRainState = false;

    // Main Menu & Emergency Roadside Assistance state
    this.isMenuOpen = false;
    this.sessionStarted = false;
    this.stuckTimer = 0;
    this.rescueBannerVisible = false;
    this.refuelHoldAccum = 0;
  }

  async init() {
    const container = document.getElementById('game-container');
    const loadingOverlay = document.getElementById('loading-overlay');
    const loadingStatus = document.getElementById('loading-status');
    const loadingFill = document.getElementById('loading-fill');

    this.engine = new GameEngine(container);
    this.assetManager = new AssetManager(this.engine.renderer);

    const assets = await this.assetManager.loadAll((pct, label) => {
      if (loadingFill) loadingFill.style.width = `${pct}%`;
      if (loadingStatus) loadingStatus.textContent = `${label} (${pct}%)`;
    });

    this.save = new SaveSystem();
    this.input = new InputManager(this.engine.renderer.domElement);
    this.audio = new AudioEngine();
    this.hud = new HUDController();
    this.modals = new ModalManager(this.input);
    this.gpsAdvisor = new GPSAdvisor();

    // World, Tiled 3x3 City, Summer Trees Pack, Gas Station GLB, PBR Environment & Physics
    this.collisionWorld = new CollisionWorld();
    this.environment = new EnvironmentSystem(this.engine.scene, assets);
    this.world = new WorldBuilder(this.engine.scene, this.collisionWorld, assets);
    this.physics = new ArticulatedPhysics(this.collisionWorld);
    this.vehicle = new VehicleController(this.engine.scene, this.physics, this.save, this.audio, assets);
    this.cameraCtrl = new CameraController(this.engine.camera, this.engine.renderer, this.engine.scene);

    // Preloaded 4 Alfa Romeo AI Traffic System
    this.traffic = new TrafficSystem(this.engine.scene, assets.aiCarGltfs);
    this.gpsRouter = new GPSRouter();
    this.jobs = new JobManager(this.save, this.vehicle, this.gpsRouter, this.audio);
    this.laws = new TrafficLawSystem(this.save, this.audio, (msg) => this.hud.toast(msg, 'fine'));

    this._bindActions();
    this._bindMainMenu();
    this._startLoop();

    // Fade out loading screen & display bright Main Menu on launch
    if (loadingOverlay) {
      loadingOverlay.classList.add('fade-out');
      setTimeout(() => loadingOverlay.remove(), 450);
    }

    this.openMainMenu(false);

    window.addEventListener('beforeunload', () => {
      if (this.sessionStarted) {
        this.save.save(this.physics);
      }
    });
  }

  _bindMainMenu() {
    this.elMenuOverlay = document.getElementById('main-menu-overlay');
    this.elMenuSummary = document.getElementById('menu-save-summary');
    this.btnMenuContinue = document.getElementById('btn-menu-continue');
    this.btnMenuNew = document.getElementById('btn-menu-new');
    this.btnMenuRescue = document.getElementById('btn-menu-rescue');
    this.btnMenuHelp = document.getElementById('btn-menu-help');

    this.elRescueBanner = document.getElementById('rescue-banner');
    this.elRescueReason = document.getElementById('rescue-reason');
    this.btnRescueNow = document.getElementById('btn-rescue-now');

    this.btnMenuContinue.onclick = () => {
      this.audio.unlock();
      this.sessionStarted = true;
      this.closeMainMenu();
      this.hud.toast('▶ Đã tiếp tục hành trình! Nhấn [J] mở Sàn nhận đơn.', 'success');
    };

    this.btnMenuNew.onclick = () => {
      this.audio.unlock();
      this.save.reset();
      this.jobs.cancelJob();
      this.jobs.refreshMarket();
      this.activeRoute = null;
      this.vehicle.resetToSpawn();
      this.stuckTimer = 0;
      this._setRescueBanner(false);
      this.sessionStarted = true;
      this.closeMainMenu();
      this.hud.toast('✨ Đã tạo game mới! Chúc bạn thượng lộ bình an.', 'success');
    };

    this.btnMenuRescue.onclick = () => {
      this.closeMainMenu();
      this.triggerRoadsideAssistance();
    };

    this.btnMenuHelp.onclick = () => {
      this.closeMainMenu();
      this.modals.openHelp();
    };

    this.btnRescueNow.onclick = () => this.triggerRoadsideAssistance();
  }

  openMainMenu(isPause = true) {
    if (this.sessionStarted) {
      this.save.save(this.physics);
    }
    this.isMenuOpen = true;
    this.input.isModalOpen = true;

    const hasSavedProgress = this.save.hasSave() || this.sessionStarted;
    this.btnMenuContinue.classList.toggle('hidden', !hasSavedProgress);
    this.btnMenuContinue.textContent = isPause && this.sessionStarted
      ? '▶ Tiếp tục lái xe (Resume)'
      : '▶ Tiếp tục chơi (Continue)';

    this.btnMenuRescue.classList.toggle('hidden', !this.sessionStarted);

    if (hasSavedProgress) {
      const d = this.save.data;
      this.elMenuSummary.textContent =
        `💾 Tiến trình đã lưu: Cấp ${d.level} · $${d.money.toLocaleString('en-US')} · ⛽ ${Math.round(d.fuel)}% dầu · ${d.completedJobs} chuyến hoàn thành`;
      this.elMenuSummary.classList.remove('hidden');
    } else {
      this.elMenuSummary.classList.add('hidden');
    }

    this.elMenuOverlay.classList.remove('hidden');
  }

  closeMainMenu() {
    this.isMenuOpen = false;
    this.elMenuOverlay.classList.add('hidden');
    if (!this.modals.isOpen()) {
      this.input.isModalOpen = false;
    }
  }

  /**
   * Emergency Roadside Assistance (F7):
   * Teleports player to nearest Gas Station, pumps emergency 30% fuel,
   * charges $200 fee (or free if player has < $200).
   */
  triggerRoadsideAssistance() {
    const fuelPois = UTILITY_POIS.filter((p) => p.type === 'fuel');
    if (fuelPois.length === 0) return;

    let nearest = fuelPois[0];
    let bestDist = Infinity;
    for (const poi of fuelPois) {
      const d = Math.hypot(this.physics.x - poi.x, this.physics.z - poi.z);
      if (d < bestDist) {
        bestDist = d;
        nearest = poi;
      }
    }

    const fee = this.save.data.money >= 200 ? 200 : 0;
    if (fee > 0) this.save.addMoney(-fee);

    this.save.data.fuel = Math.max(this.save.data.fuel, 30);
    this.vehicle.teleportToGasStation(nearest);
    this.save.save(this.physics);
    this.stuckTimer = 0;
    this._setRescueBanner(false);
    this.audio.playAirBrakeHiss();

    const feeText = fee > 0 ? `Phí cứu hộ -$${fee}` : 'Miễn phí hỗ trợ';
    this.hud.toast(
      `🚑 Đã kéo xe về ${nearest.name}, bơm tạm 30% dầu (${feeText}). Nhấn [Enter] hoặc giữ [F] để đổ đầy!`,
      'success'
    );
  }

  _setRescueBanner(visible, reasonText = '') {
    if (visible === this.rescueBannerVisible && !reasonText) return;
    this.rescueBannerVisible = visible;
    this.elRescueBanner.classList.toggle('hidden', !visible);
    if (visible && reasonText) {
      this.elRescueReason.textContent = reasonText;
    }
  }

  _bindActions() {
    const unlockAudio = () => this.audio.unlock();
    window.addEventListener('keydown', unlockAudio, { once: true });
    window.addEventListener('mousedown', unlockAudio, { once: true });

    document.getElementById('btn-open-jobs').onclick = () => this._openJobsModal();
    document.getElementById('btn-rescue-top').onclick = () => this.triggerRoadsideAssistance();
    document.getElementById('btn-open-menu').onclick = () => this.openMainMenu(true);
    document.getElementById('btn-toggle-weather').onclick = () => {
      this.environment.cycleWeatherOrTime();
      this.hud.toast(`Thời tiết / Giờ: ${this.environment.getFormattedTime()} · ${this.environment.getWeatherLabel()}`);
    };

    // ESC toggles Main Menu or closes any open modal
    this.input.onAction('escape', () => {
      if (this.modals.isOpen()) {
        this.modals.close();
      } else if (this.isMenuOpen && this.sessionStarted) {
        this.closeMainMenu();
      } else if (!this.isMenuOpen) {
        this.openMainMenu(true);
      }
    });

    this.input.onAction('rescue', () => this.triggerRoadsideAssistance());
    this.input.onAction('jobs', () => this._openJobsModal());
    this.input.onAction('help', () => this.modals.openHelp());

    this.input.onAction('engine', () => {
      const res = this.vehicle.toggleEngine();
      this.hud.toast(res.msg, res.ok ? 'info' : 'warn');
    });

    this.input.onAction('handbrake', () => {
      const on = this.vehicle.toggleHandbrake();
      this.hud.toast(on ? '🅿️ Đã kéo phanh tay' : '🟢 Đã nhả phanh tay');
    });

    this.input.onAction('lights', () => {
      const on = this.vehicle.toggleLights();
      this.hud.toast(on ? '💡 Đã bật đèn pha' : 'Đèn pha: Tắt');
    });

    this.input.onAction('wiper', () => {
      const on = this.vehicle.toggleWipers();
      this.hud.toast(on ? 'Cần gạt mưa: Bật' : 'Cần gạt mưa: Tắt');
    });

    this.input.onAction('signalLeft', () => this.vehicle.toggleSignal('left'));
    this.input.onAction('signalRight', () => this.vehicle.toggleSignal('right'));

    this.input.onAction('hornDown', () => this.audio.setHorn(true));
    this.input.onAction('hornUp', () => this.audio.setHorn(false));

    this.input.onAction('cruise', () => {
      const res = this.vehicle.toggleCruise();
      if (res.active) this.hud.toast(`Ga tự động (Cruise): ${res.target} km/h`, 'success');
      else this.hud.toast('Ga tự động: Tắt');
    });

    this.input.onAction('gearMode', () => {
      const manual = this.vehicle.toggleManualMode();
      this.hud.toast(manual ? '⚙️ Chế độ Số Sàn (Q: Giảm số / R: Tăng số)' : '⚙️ Chế độ Hộp Số Tự Động');
    });
    this.input.onAction('shiftUp', () => this.vehicle.shiftUp());
    this.input.onAction('shiftDown', () => this.vehicle.shiftDown());

    this.input.onAction('camera', (camNum) => {
      this.cameraCtrl.setMode(camNum, this.vehicle);
      this.hud.toast(this.cameraCtrl.getModeName());
    });

    this.input.onAction('couple', () => {
      const drop = this.jobs.getDropoffStatus(this.physics);
      if (drop.aligned) {
        this._finishDelivery(true);
        return;
      }
      const res = this.vehicle.tryCoupleOrUncouple();
      this.hud.toast(res.msg, res.changed ? 'success' : 'warn');
      this.routeTimer = 0;
    });

    this.input.onAction('interact', () => {
      const drop = this.jobs.getDropoffStatus(this.physics);
      if (drop.aligned) {
        this._finishDelivery(true);
        return;
      }
      if (this.nearbyPoi) {
        this._openPoiModal(this.nearbyPoi);
      }
    });
  }

  _openJobsModal() {
    this.modals.openJobMarket(
      this.jobs,
      (jobId) => {
        const job = this.jobs.acceptJob(jobId);
        if (job) {
          this.routeTimer = 0;
          this.hud.toast(`📦 Đã nhận đơn: ${job.name}! Đi tới ${job.fromDepot.shortName} để móc rơ-moóc [T].`, 'success');
        }
      },
      () => {
        this.jobs.cancelJob();
        this.activeRoute = null;
        this.hud.toast('Đã hủy chuyến hàng hiện tại.', 'warn');
      }
    );
  }

  _finishDelivery(manualParked) {
    const report = this.jobs.completeDelivery(manualParked);
    if (report) {
      this.activeRoute = null;
      this.hud.setPrompt(null);
      this.save.save(this.physics);
      this.modals.openDeliverySummary(report);
    }
  }

  _openPoiModal(poi) {
    if (poi.type === 'fuel') {
      this.modals.openGasStation(this.save, this.vehicle, (cost) => {
        this.save.addMoney(-cost);
        this.save.data.fuel = 100;
        this.save.save(this.physics);
        this.hud.toast('⛽ Đã đổ đầy bình nhiên liệu!', 'success');
      });
    } else if (poi.type === 'garage') {
      this.modals.openGarage(this.save, this.vehicle, (msg) => this.hud.toast(msg, 'success'));
    } else if (poi.type === 'rest') {
      this.modals.openRestStop(this.save, (cost) => {
        this.save.addMoney(-cost);
        this.save.data.fatigue = 0;
        this.save.save(this.physics);
        this.environment.advanceHours(4);
        this.hud.toast('🛏️ Đã ngủ nghỉ 4 giờ — Thể lực hồi phục 100%!', 'success');
      });
    }
  }

  _updatePrompts() {
    if (this.jobs.activeJob && this.jobs.activeJob.phase === 'pickup' && this.physics.trailer) {
      const check = this.physics.canCouple();
      if (check.dist < 22) {
        if (check.ok) {
          this.hud.setPrompt({
            text: '🔗 Sẵn sàng móc rơ-moóc! Nhấn [T] để kết nối',
            sub: 'Khớp nối đầu kéo đã thẳng hàng với chốt rơ-moóc',
            ready: true
          });
        } else {
          this.hud.setPrompt({
            text: `🚛 Lùi đầu kéo khớp vào đầu rơ-moóc (${check.dist.toFixed(1)}m)`,
            sub: 'Nhấn [3] (Cam trên cao) hoặc [4] (Cam khớp nối) để căn dễ hơn · Sau đó nhấn [T]',
            ready: false
          });
        }
        return;
      }
    }

    if (this.jobs.activeJob && this.jobs.activeJob.phase === 'delivering') {
      const drop = this.jobs.getDropoffStatus(this.physics);
      if (drop.aligned) {
        this.hud.setPrompt({
          text: '✅ Rơ-moóc đã vào đúng ô đỗ! Nhấn [Enter] hoặc [T] để trả hàng',
          sub: 'Nhận ngay thưởng tự lùi đỗ: +$250 & +150 XP!',
          ready: true
        });
        return;
      } else if (drop.inYard) {
        this.hud.setPrompt({
          text: `🅿️ Đưa rơ-moóc vào ô phát sáng (còn ${drop.dist.toFixed(1)}m)`,
          sub: 'Gợi ý: Nhấn [3] để nhìn từ trên cao khi lùi rơ-moóc',
          ready: false,
          buttonLabel: '⚡ Bỏ qua đỗ xe (Auto-Park)',
          onButtonClick: () => this._finishDelivery(false)
        });
        return;
      }
    }

    this.nearbyPoi = null;
    for (const poi of UTILITY_POIS) {
      const d = Math.hypot(this.physics.x - poi.x, this.physics.z - poi.z);
      if (d < poi.radius) {
        this.nearbyPoi = poi;
        this.hud.setPrompt({
          text: `${poi.icon} ${poi.name} — Nhấn [Enter] để tương tác`,
          sub: poi.type === 'fuel'
            ? 'Nhấn [Enter] để đổ đầy bình, hoặc giữ phím [F] để bơm dầu trực tiếp'
            : poi.type === 'garage'
              ? 'Sửa xe, nâng cấp động cơ & đổi màu sơn'
              : 'Nghỉ ngơi hồi phục thể lực',
          ready: true
        });
        return;
      }
    }

    this.hud.setPrompt(null);
  }

  _startLoop() {
    let lastTime = performance.now();
    let accumulator = 0;
    const fixedDt = 1 / 60;

    const frame = (now) => {
      requestAnimationFrame(frame);
      const rawDt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const isPaused = this.modals.isOpen() || this.isMenuOpen;
      if (!isPaused) {
        accumulator += rawDt;
        while (accumulator >= fixedDt) {
          this._fixedUpdate(fixedDt);
          accumulator -= fixedDt;
        }
      } else if (this.isMenuOpen && this.cameraCtrl.mode === 2) {
        // Gentle scenic orbit around the Scania truck while Main Menu is open
        this.cameraCtrl.orbitYaw += rawDt * 0.14;
      }

      this.cameraCtrl.update(rawDt, this.physics, this.input, this.vehicle);
      this.engine.render();

      const roadInfo = getRoadInfoAt(this.physics.x, this.physics.z);
      const targetInfo = this.jobs.getActiveTarget();
      this.gpsAdvisor.update(this.physics, roadInfo, this.activeRoute, targetInfo, this.traffic.vehicles);
      this.hud.update(
        this.save,
        this.vehicle,
        this.physics,
        this.environment,
        this.cameraCtrl,
        roadInfo,
        this.jobs.activeJob
      );
    };

    requestAnimationFrame(frame);
  }

  _fixedUpdate(dt) {
    this.environment.update(dt, this.physics.x, this.physics.z);

    const isRain = this.environment.weather === 'rain';
    if (isRain !== this.lastRainState) {
      this.lastRainState = isRain;
      this.world.updateWetness(isRain);
    }

    this.world.update(dt);
    this.traffic.update(dt, this.world, this.physics);

    this.vehicle.update(
      dt,
      this.input,
      this.traffic.vehicles,
      this.environment.getGripMultiplier(),
      this.jobs.activeJob,
      (collision) => {
        if (collision.tag === 'traffic') {
          this.laws.notifyTrafficCollision();
        } else {
          this.hud.toast('💥 Va chạm! Xe & hàng hóa bị hư hại nhẹ.', 'warn');
        }
      },
      isRain
    );

    // Hold [F] inside green gas station trigger zone for continuous live refueling
    if (this.nearbyPoi && this.nearbyPoi.type === 'fuel' && this.input.holdRefuel && this.save.data.fuel < 99.9) {
      const specs = this.vehicle.getSpecs();
      const fillPct = 28 * dt; // fills ~28% per second while holding F
      const actualPct = Math.min(fillPct, 100 - this.save.data.fuel);
      const liters = (actualPct / 100) * specs.fuelCapacityL;
      const cost = liters * 1.65;
      if (this.save.data.money >= Math.ceil(cost)) {
        this.save.data.fuel = Math.min(100, this.save.data.fuel + actualPct);
        this.refuelHoldAccum += cost;
        if (this.refuelHoldAccum >= 1) {
          const charge = Math.floor(this.refuelHoldAccum);
          this.save.addMoney(-charge);
          this.refuelHoldAccum -= charge;
        }
      }
    }

    // Emergency Roadside Assistance Auto-Detection (Out of fuel OR Stuck)
    const speedKmh = this.vehicle.getSpeedKmh();
    if (this.save.data.fuel <= 0.1) {
      this._setRescueBanner(true, '⛽ Xe đã cạn sạch nhiên liệu! Gọi cứu hộ về trạm xăng gần nhất.');
    } else {
      const tryingToMove = (this.input.throttle > 0.5 || this.input.brake > 0.5) && !this.vehicle.handbrake && this.vehicle.engineOn;
      if (tryingToMove && speedKmh < 1.2) {
        this.stuckTimer += dt;
      } else {
        this.stuckTimer = Math.max(0, this.stuckTimer - dt * 2);
      }

      if (this.stuckTimer > 4.0) {
        this._setRescueBanner(true, '⚠️ Xe đang bị kẹt! Bấm nút hoặc nhấn [F7] để kéo xe về trạm xăng.');
      } else if (this.rescueBannerVisible && speedKmh > 6) {
        this._setRescueBanner(false);
      }
    }

    this.jobs.update(dt, this.physics, this.world);
    this.laws.update(dt, this.vehicle, this.physics, this.world, this.environment);
    this._updatePrompts();

    this.routeTimer -= dt;
    if (this.routeTimer <= 0) {
      this.routeTimer = 0.45;
      const target = this.jobs.getActiveTarget();
      if (target) {
        this.activeRoute = this.gpsRouter.computeRoute(
          this.physics.x,
          this.physics.z,
          target.x,
          target.z,
          target.nodeId
        );
      } else {
        this.activeRoute = null;
      }
    }

    // Periodic auto-save including truck world position
    this.autoSaveTimer += dt;
    if (this.autoSaveTimer >= 6) {
      this.autoSaveTimer = 0;
      this.save.save(this.physics);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new EuroHaulApp();
  window.__euroHaul = app;
  app.init();
});
