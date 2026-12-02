export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.initialized = false;
    this.muted = false;

    this.engineOsc1 = null;
    this.engineOsc2 = null;
    this.engineGain = null;
    this.engineFilter = null;

    this.hornOsc1 = null;
    this.hornOsc2 = null;
    this.hornGain = null;

    this.reverseBeepTimer = 0;
    this.signalClickTimer = 0;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    // Diesel engine dual-oscillator synth
    this.engineOsc1 = this.ctx.createOscillator();
    this.engineOsc2 = this.ctx.createOscillator();
    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineGain = this.ctx.createGain();

    this.engineOsc1.type = 'sawtooth';
    this.engineOsc2.type = 'triangle';
    this.engineOsc1.frequency.value = 38;
    this.engineOsc2.frequency.value = 76;

    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 180;
    this.engineFilter.Q.value = 2.2;

    this.engineGain.gain.value = 0.0;

    this.engineOsc1.connect(this.engineFilter);
    this.engineOsc2.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.ctx.destination);

    this.engineOsc1.start();
    this.engineOsc2.start();

    // Air horn dual-tone
    this.hornOsc1 = this.ctx.createOscillator();
    this.hornOsc2 = this.ctx.createOscillator();
    this.hornGain = this.ctx.createGain();
    const hornFilter = this.ctx.createBiquadFilter();
    hornFilter.type = 'lowpass';
    hornFilter.frequency.value = 950;

    this.hornOsc1.type = 'sawtooth';
    this.hornOsc2.type = 'sawtooth';
    this.hornOsc1.frequency.value = 185;
    this.hornOsc2.frequency.value = 233;
    this.hornGain.gain.value = 0.0;

    this.hornOsc1.connect(hornFilter);
    this.hornOsc2.connect(hornFilter);
    hornFilter.connect(this.hornGain);
    this.hornGain.connect(this.ctx.destination);
    this.hornOsc1.start();
    this.hornOsc2.start();

    this.initialized = true;
  }

  update(dt, { engineOn, rpm, throttle, isReversing, blinkerOn }) {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;

    if (engineOn) {
      const rpmNorm = Math.max(0, Math.min(1, (rpm - 550) / 1850));
      const baseFreq = 34 + rpmNorm * 72;
      this.engineOsc1.frequency.setTargetAtTime(baseFreq, now, 0.05);
      this.engineOsc2.frequency.setTargetAtTime(baseFreq * 2.01, now, 0.05);
      this.engineFilter.frequency.setTargetAtTime(140 + rpmNorm * 420 + throttle * 140, now, 0.06);
      this.engineGain.gain.setTargetAtTime(0.055 + rpmNorm * 0.065 + throttle * 0.03, now, 0.08);
    } else {
      this.engineGain.gain.setTargetAtTime(0.0, now, 0.12);
    }

    // Reverse warning beep
    if (engineOn && isReversing) {
      this.reverseBeepTimer -= dt;
      if (this.reverseBeepTimer <= 0) {
        this.reverseBeepTimer = 0.65;
        this._beep(1180, 0.16, 0.05, 'square');
      }
    } else {
      this.reverseBeepTimer = 0.05;
    }

    // Turn signal relay tick-tock
    if (blinkerOn) {
      this.signalClickTimer -= dt;
      if (this.signalClickTimer <= 0) {
        this.signalClickTimer = 0.42;
        this._beep(760, 0.02, 0.035, 'triangle');
      }
    } else {
      this.signalClickTimer = 0;
    }
  }

  setHorn(active) {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    this.hornGain.gain.setTargetAtTime(active ? 0.12 : 0.0, now, 0.03);
  }

  playStarter() {
    this.unlock();
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(60, now);
    osc.frequency.linearRampToValueAtTime(115, now + 0.18);
    osc.frequency.linearRampToValueAtTime(85, now + 0.35);
    osc.frequency.linearRampToValueAtTime(140, now + 0.55);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.62);
  }

  playAirBrakeHiss() {
    if (!this.initialized || this.muted) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.28);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2600;
    filter.Q.value = 1.1;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.11, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.28);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  }

  playCouplingClunk() {
    if (!this.initialized || this.muted) return;
    this._beep(110, 0.14, 0.14, 'triangle');
    setTimeout(() => this.playAirBrakeHiss(), 120);
  }

  playCrash(intensity = 0.5) {
    if (!this.initialized || this.muted) return;
    const vol = Math.min(0.22, 0.06 + intensity * 0.16);
    this._beep(75, 0.22, vol, 'sawtooth');
  }

  playFine() {
    if (!this.initialized || this.muted) return;
    this._beep(520, 0.12, 0.07, 'square');
    setTimeout(() => this._beep(390, 0.18, 0.07, 'square'), 130);
  }

  playSuccess() {
    if (!this.initialized || this.muted) return;
    this._beep(523, 0.12, 0.07, 'triangle');
    setTimeout(() => this._beep(659, 0.12, 0.07, 'triangle'), 120);
    setTimeout(() => this._beep(784, 0.24, 0.08, 'triangle'), 240);
  }

  _beep(freq, duration, volume, type = 'sine') {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }
}
