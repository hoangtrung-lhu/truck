export class HUDController {
  constructor() {
    this.elLevel = document.getElementById('hud-level');
    this.elXp = document.getElementById('hud-xp');
    this.elMoney = document.getElementById('hud-money');
    this.elTime = document.getElementById('hud-time');
    this.elWeather = document.getElementById('hud-weather');
    this.elJobStatus = document.getElementById('job-status-text');

    this.elSpeed = document.getElementById('hud-speed');
    this.elGear = document.getElementById('hud-gear');
    this.barRpm = document.getElementById('bar-rpm');
    this.valRpm = document.getElementById('val-rpm');
    this.barFuel = document.getElementById('bar-fuel');
    this.valFuel = document.getElementById('val-fuel');
    this.barFatigue = document.getElementById('bar-fatigue');
    this.valFatigue = document.getElementById('val-fatigue');
    this.barTruckDmg = document.getElementById('bar-truck-dmg');
    this.valTruckDmg = document.getElementById('val-truck-dmg');
    this.barCargoDmg = document.getElementById('bar-cargo-dmg');
    this.valCargoDmg = document.getElementById('val-cargo-dmg');
    this.rowCargoDmg = document.getElementById('cargo-dmg-row');

    this.indEngine = document.getElementById('ind-engine');
    this.indPark = document.getElementById('ind-park');
    this.indLeft = document.getElementById('ind-left');
    this.indRight = document.getElementById('ind-right');
    this.indLights = document.getElementById('ind-lights');
    this.indCruise = document.getElementById('ind-cruise');
    this.indWiper = document.getElementById('ind-wiper');
    this.indTrailer = document.getElementById('ind-trailer');
    this.indCam = document.getElementById('ind-cam');

    this.elFatigueOverlay = document.getElementById('fatigue-overlay');
    this.elPrompt = document.getElementById('action-prompt');
    this.elPromptText = document.getElementById('action-prompt-text');
    this.elPromptSub = document.getElementById('action-prompt-sub');
    this.elPromptButtons = document.getElementById('action-prompt-buttons');
    this.elToastContainer = document.getElementById('toast-container');

    this._lastPromptKey = '';
  }

  toast(message, type = 'info') {
    const div = document.createElement('div');
    div.className = `toast ${type}`;
    div.textContent = message;
    this.elToastContainer.appendChild(div);
    setTimeout(() => {
      div.style.opacity = '0';
      div.style.transition = 'opacity 0.3s';
      setTimeout(() => div.remove(), 320);
    }, 3600);
  }

  setPrompt(config) {
    if (!config) {
      if (this._lastPromptKey !== '') {
        this._lastPromptKey = '';
        this.elPrompt.classList.add('hidden');
      }
      return;
    }

    const key = `${config.text}|${config.sub || ''}|${config.ready ? '1' : '0'}|${config.buttonLabel || ''}`;
    if (key === this._lastPromptKey) return;
    this._lastPromptKey = key;

    this.elPrompt.classList.remove('hidden');
    this.elPrompt.classList.toggle('ready', Boolean(config.ready));
    this.elPromptText.textContent = config.text;
    this.elPromptSub.textContent = config.sub || '';
    this.elPromptButtons.innerHTML = '';

    if (config.buttonLabel && config.onButtonClick) {
      const btn = document.createElement('button');
      btn.className = 'btn-action amber';
      btn.textContent = config.buttonLabel;
      btn.onclick = config.onButtonClick;
      this.elPromptButtons.appendChild(btn);
    }
  }

  update(save, vehicle, physics, environment, cameraCtrl, roadInfo, activeJob) {
    const d = save.data;
    this.elLevel.textContent = String(d.level);
    this.elXp.textContent = `${d.xp} / ${save.getXpForNextLevel(d.level)}`;
    this.elMoney.textContent = `$${d.money.toLocaleString('en-US')}`;
    this.elTime.textContent = environment.getFormattedTime();
    this.elWeather.textContent = environment.getWeatherLabel();

    if (!activeJob) {
      this.elJobStatus.textContent = 'Chưa nhận đơn hàng — Nhấn [J] để mở Sàn nhận đơn';
    } else if (activeJob.phase === 'pickup') {
      this.elJobStatus.textContent = `📦 ${activeJob.name} · Tới ${activeJob.fromDepot.shortName} để móc rơ-moóc [T]`;
    } else {
      const mins = Math.floor(activeJob.timeLeftSec / 60);
      const secs = Math.floor(activeJob.timeLeftSec % 60);
      this.elJobStatus.textContent = `🚛 ${activeJob.name} (${(activeJob.massKg / 1000).toFixed(1)}t) → ${activeJob.toDepot.shortName} · Hạn: ${mins}:${String(secs).padStart(2, '0')}`;
    }

    // Speed & Gear
    const kmh = Math.round(vehicle.getSpeedKmh());
    this.elSpeed.textContent = String(kmh);
    this.elSpeed.classList.toggle('overspeed', kmh > roadInfo.speedLimit + 6);

    const gearLabel = vehicle.getCurrentGearLabel();
    this.elGear.textContent = vehicle.manualMode ? `${gearLabel} (M)` : gearLabel;
    this.elGear.className = 'gear-badge';
    if (vehicle.gearMode === 'R') this.elGear.classList.add('reverse');
    else if (vehicle.gearMode === 'N') this.elGear.classList.add('neutral');

    // Bars
    const rpmPct = Math.min(100, (vehicle.rpm / 2400) * 100);
    this.barRpm.style.width = `${rpmPct}%`;
    this.valRpm.textContent = String(Math.round(vehicle.rpm));

    const fuelPct = Math.round(d.fuel);
    this.barFuel.style.width = `${fuelPct}%`;
    this.valFuel.textContent = `${fuelPct}%`;

    const fatPct = Math.round(d.fatigue);
    this.barFatigue.style.width = `${fatPct}%`;
    this.valFatigue.textContent = `${fatPct}%`;

    const truckDmg = Math.round(d.truckDamage);
    this.barTruckDmg.style.width = `${truckDmg}%`;
    this.valTruckDmg.textContent = `${truckDmg}%`;

    this.rowCargoDmg.style.opacity = activeJob ? '1' : '0.4';
    const cargoDmg = Math.round(vehicle.cargoDamage);
    this.barCargoDmg.style.width = `${cargoDmg}%`;
    this.valCargoDmg.textContent = `${cargoDmg}%`;

    // Fatigue drowsiness overlay above 72%
    if (d.fatigue > 72) {
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.0025);
      const strength = ((d.fatigue - 72) / 28) * (0.45 + pulse * 0.45);
      this.elFatigueOverlay.style.opacity = String(Math.min(0.9, strength));
    } else {
      this.elFatigueOverlay.style.opacity = '0';
    }

    // Indicators
    this.indEngine.className = `ind ${vehicle.engineOn ? 'active-green' : ''}`;
    this.indPark.className = `ind ${vehicle.handbrake ? 'active-red' : ''}`;
    this.indLeft.className = `ind ${vehicle.signalLeft && vehicle.blinkerLit ? 'active-amber' : ''}`;
    this.indRight.className = `ind ${vehicle.signalRight && vehicle.blinkerLit ? 'active-amber' : ''}`;
    this.indLights.className = `ind ${vehicle.lightsOn ? 'active-blue' : ''}`;
    this.indCruise.className = `ind ${vehicle.cruiseControl ? 'active-green' : ''}`;
    this.indCruise.textContent = vehicle.cruiseControl ? `CRUISE ${vehicle.cruiseTargetKmh}` : 'CRUISE';
    this.indWiper.className = `ind ${vehicle.wipersOn ? 'active-blue' : ''}`;
    this.indTrailer.className = `ind ${physics.trailer && physics.trailer.coupled ? 'active-green' : ''}`;
    this.indCam.textContent = cameraCtrl.getModeName();
  }
}
