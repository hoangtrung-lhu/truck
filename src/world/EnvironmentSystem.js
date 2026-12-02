import * as THREE from 'three';

export class EnvironmentSystem {
  constructor(scene, assets = {}) {
    this.scene = scene;
    this.timeHours = 10.0; // Bright realistic European morning
    this.timeScale = 0.05;
    this.weather = 'sunny';

    // HDRI / EXR Environments loaded via RGBELoader / EXRLoader
    this.skies = [];
    if (assets.skyHdr && assets.skyEnvMap) {
      this.skies.push({ name: 'HDRI Day', bg: assets.skyHdr, env: assets.skyEnvMap });
    }
    if (assets.skyAltExr && assets.skyAltEnvMap) {
      this.skies.push({ name: 'Citrus PureSky', bg: assets.skyAltExr, env: assets.skyAltEnvMap });
    }
    this.activeSkyIdx = 0;

    // Fog & fallback color
    this.fallbackSkyColor = new THREE.Color('#8ecae6');
    this.fogColor = new THREE.Color('#c7e1f3');
    this.scene.fog = new THREE.Fog(this.fogColor, 175, 560);

    this._applyActiveSky();

    // Subtle Hemisphere bounce fill
    this.hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x4d7c0f, 0.45);
    this.scene.add(this.hemiLight);

    // Primary Sun DirectionalLight with 2048x2048 PCFSoftShadowMap
    this.sunLight = new THREE.DirectionalLight(0xfffaf0, 2.2);
    this.sunLight.position.set(120, 180, 90);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 15;
    this.sunLight.shadow.camera.far = 520;
    const d = 140;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.00045;
    this.sunLight.shadow.normalBias = 0.03;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this._createRainParticles();
  }

  _applyActiveSky() {
    if (this.skies.length > 0) {
      const sky = this.skies[this.activeSkyIdx];
      this.scene.background = sky.bg;
      this.scene.environment = sky.env;
      this.scene.backgroundBlurriness = 0.02;
      this.scene.backgroundIntensity = 1.0;
      this.scene.environmentIntensity = 0.95;
    } else {
      this.scene.background = this.fallbackSkyColor;
    }
  }

  toggleSkyPreset() {
    if (this.skies.length < 2) return null;
    this.activeSkyIdx = (this.activeSkyIdx + 1) % this.skies.length;
    this._applyActiveSky();
    return this.skies[this.activeSkyIdx].name;
  }

  _createRainParticles() {
    const count = 950;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 95;
      positions[i * 3 + 1] = Math.random() * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 95;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xdbeafe,
      size: 0.32,
      transparent: true,
      opacity: 0.65
    });
    this.rainPoints = new THREE.Points(geo, mat);
    this.rainPoints.visible = false;
    this.scene.add(this.rainPoints);
  }

  cycleWeatherOrTime() {
    if (this.weather === 'sunny' && !this.isNight() && this.timeHours < 17) {
      this.weather = 'rain';
    } else if (this.weather === 'rain') {
      this.weather = 'fog';
    } else if (this.weather === 'fog') {
      this.weather = 'sunny';
      this.timeHours = 18.2; // Golden Hour Sunset
    } else if (this.timeHours >= 17 && this.timeHours < 20) {
      this.timeHours = 22.0; // Night
    } else {
      this.weather = 'sunny';
      this.timeHours = 10.0; // Bright Morning
      // Also alternate between sky.hdr and sky_alt.exr on full loop if available
      if (this.skies.length > 1) this.toggleSkyPreset();
    }
  }

  advanceHours(hours) {
    this.timeHours = (this.timeHours + hours) % 24;
  }

  isNight() {
    return this.timeHours >= 19.5 || this.timeHours < 5.5;
  }

  getGripMultiplier() {
    if (this.weather === 'rain') return 0.72;
    if (this.weather === 'fog') return 0.90;
    return 1.0;
  }

  getFormattedTime() {
    const h = Math.floor(this.timeHours) % 24;
    const m = Math.floor((this.timeHours % 1) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  getWeatherLabel() {
    if (this.weather === 'rain') return '🌧️ Mưa';
    if (this.weather === 'fog') return '🌫️ Sương mù';
    if (this.isNight()) return '🌙 Đêm';
    if (this.timeHours >= 17 && this.timeHours < 19.5) return '🌅 Hoàng hôn';
    return '☀️ Nắng PBR';
  }

  update(dt, focusX, focusZ) {
    this.timeHours = (this.timeHours + dt * this.timeScale) % 24;

    const angle = ((this.timeHours - 6) / 12) * Math.PI;
    const sunElev = Math.sin(angle);
    const dayFactor = Math.max(0, Math.min(1, (sunElev + 0.14) / 0.82));
    const sunsetFactor = Math.max(0, 1 - Math.abs(sunElev - 0.12) * 4.5);

    const weatherDim = this.weather === 'rain' ? 0.52 : this.weather === 'fog' ? 0.65 : 1.0;

    // Dynamically modulate HDRI sky & IBL reflections with time of day + weather
    if (this.skies.length > 0) {
      const skyIntensity = (0.08 + dayFactor * 0.96) * weatherDim;
      this.scene.backgroundIntensity = skyIntensity;
      this.scene.environmentIntensity = (0.15 + dayFactor * 0.85) * weatherDim;
      this.scene.backgroundBlurriness = this.weather === 'fog' ? 0.35 : this.weather === 'rain' ? 0.14 : 0.02;
    }

    // Fog tint matching time & weather
    const nightCol = new THREE.Color('#0c172a');
    const sunsetCol = new THREE.Color('#fdba74');
    const dayCol = new THREE.Color('#cfe7f5');
    const rainCol = new THREE.Color('#64748b');
    const fogCol = new THREE.Color('#cbd5e1');

    this.fogColor.copy(nightCol).lerp(dayCol, dayFactor);
    this.fogColor.lerp(sunsetCol, sunsetFactor * 0.5);
    if (this.weather === 'rain') this.fogColor.lerp(rainCol, 0.58);
    if (this.weather === 'fog') this.fogColor.lerp(fogCol, 0.72);
    this.scene.fog.color.copy(this.fogColor);

    if (this.skies.length === 0) {
      this.fallbackSkyColor.copy(this.fogColor);
    }

    if (this.weather === 'fog') {
      this.scene.fog.near = 24;
      this.scene.fog.far = 155;
    } else if (this.weather === 'rain') {
      this.scene.fog.near = 60;
      this.scene.fog.far = 270;
    } else {
      this.scene.fog.near = 190;
      this.scene.fog.far = 590;
    }

    // Sun DirectionalLight tracking player truck for crisp 2048x2048 shadows
    const sunX = focusX + Math.cos(angle) * 145;
    const sunY = Math.max(38, Math.sin(angle) * 185);
    const sunZ = focusZ + 85;
    this.sunLight.position.set(sunX, sunY, sunZ);
    this.sunLight.target.position.set(focusX, 0, focusZ);
    this.sunLight.target.updateMatrixWorld();

    // Warm golden sunlight near sunrise/sunset
    this.sunLight.color.setHex(0xfffaf0).lerp(new THREE.Color(0xff9e5e), sunsetFactor * 0.65);
    this.sunLight.intensity = (0.18 + dayFactor * 2.15) * weatherDim;
    this.hemiLight.intensity = (0.16 + dayFactor * 0.42) * weatherDim;

    // Rain streaks
    this.rainPoints.visible = this.weather === 'rain';
    if (this.rainPoints.visible) {
      this.rainPoints.position.set(focusX, 0, focusZ);
      const posAttr = this.rainPoints.geometry.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] -= 35 * dt;
        if (arr[i + 1] < 0) arr[i + 1] = 38;
      }
      posAttr.needsUpdate = true;
    }
  }
}
