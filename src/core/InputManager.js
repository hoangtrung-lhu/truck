export class InputManager {
  constructor(domElement) {
    this.keys = new Set();
    this.listeners = new Map();
    this.isModalOpen = false;

    this.isDragging = false;
    this.lastMouseX = 0;
    this.lastMouseY = 0;
    this.orbitDeltaX = 0;
    this.orbitDeltaY = 0;
    this.wheelDelta = 0;

    window.addEventListener('keydown', (e) => this._onKeyDown(e));
    window.addEventListener('keyup', (e) => this._onKeyUp(e));
    window.addEventListener('blur', () => this.keys.clear());

    domElement.addEventListener('mousedown', (e) => {
      if (e.button === 0 || e.button === 2) {
        this.isDragging = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
      }
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging || this.isModalOpen) return;
      this.orbitDeltaX += e.clientX - this.lastMouseX;
      this.orbitDeltaY += e.clientY - this.lastMouseY;
      this.lastMouseX = e.clientX;
      this.lastMouseY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    domElement.addEventListener('wheel', (e) => {
      if (this.isModalOpen) return;
      this.wheelDelta += Math.sign(e.deltaY);
    }, { passive: true });

    domElement.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  onAction(action, callback) {
    if (!this.listeners.has(action)) this.listeners.set(action, []);
    this.listeners.get(action).push(callback);
  }

  _emit(action, payload) {
    const cbs = this.listeners.get(action);
    if (!cbs) return;
    for (const cb of cbs) cb(payload);
  }

  _onKeyDown(e) {
    const code = e.code;

    // Escape always works (closes modal or toggles Main Menu)
    if (code === 'Escape') {
      e.preventDefault();
      this._emit('escape');
      return;
    }

    if (this.isModalOpen) return;

    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'F1', 'F7'].includes(code)) {
      e.preventDefault();
    }

    const firstPress = !this.keys.has(code);
    this.keys.add(code);

    if (!firstPress) return;

    switch (code) {
      case 'Space': this._emit('handbrake'); break;
      case 'KeyE': this._emit('engine'); break;
      case 'KeyT': this._emit('couple'); break;
      case 'Enter': this._emit('interact'); break;
      case 'BracketLeft': this._emit('signalLeft'); break;
      case 'BracketRight': this._emit('signalRight'); break;
      case 'KeyL': this._emit('lights'); break;
      case 'KeyH': this._emit('hornDown'); break;
      case 'KeyP': this._emit('wiper'); break;
      case 'KeyC': this._emit('cruise'); break;
      case 'KeyJ': this._emit('jobs'); break;
      case 'KeyM': this._emit('gearMode'); break;
      case 'KeyQ': this._emit('shiftDown'); break;
      case 'KeyR': this._emit('shiftUp'); break;
      case 'Digit1': this._emit('camera', 1); break;
      case 'Digit2': this._emit('camera', 2); break;
      case 'Digit3': this._emit('camera', 3); break;
      case 'Digit4': this._emit('camera', 4); break;
      case 'F1': this._emit('help'); break;
      case 'F7': this._emit('rescue'); break;
    }
  }

  _onKeyUp(e) {
    const code = e.code;
    this.keys.delete(code);
    if (code === 'KeyH') {
      this._emit('hornUp');
    }
  }

  get throttle() {
    if (this.isModalOpen) return 0;
    return (this.keys.has('KeyW') || this.keys.has('ArrowUp')) ? 1 : 0;
  }

  get brake() {
    if (this.isModalOpen) return 0;
    return (this.keys.has('KeyS') || this.keys.has('ArrowDown')) ? 1 : 0;
  }

  get steer() {
    if (this.isModalOpen) return 0;
    const left = (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) ? 1 : 0;
    const right = (this.keys.has('KeyD') || this.keys.has('ArrowRight')) ? 1 : 0;
    return left - right;
  }

  get engineBrake() {
    if (this.isModalOpen) return false;
    return this.keys.has('KeyB');
  }

  get holdRefuel() {
    if (this.isModalOpen) return false;
    return this.keys.has('KeyF');
  }

  consumeOrbit() {
    const res = { dx: this.orbitDeltaX, dy: this.orbitDeltaY, wheel: this.wheelDelta };
    this.orbitDeltaX = 0;
    this.orbitDeltaY = 0;
    this.wheelDelta = 0;
    return res;
  }
}
