import * as THREE from 'three';

export class CameraController {
  constructor(camera, renderer, scene) {
    this.camera = camera;
    this.renderer = renderer;
    this.scene = scene;
    this.mode = 2; // Default: 3rd-person Chase Camera

    // Orbit offsets for Camera 2
    this.orbitYaw = 0;
    this.orbitPitch = 0.26;
    this.orbitDist = 15.0;

    this.currentPos = new THREE.Vector3();
    this.currentLook = new THREE.Vector3();
    this.initialized = false;

    // Lightweight Cabin Rearview Mirror cameras + offscreen render targets
    this.mirrorLeftCam = new THREE.PerspectiveCamera(48, 220 / 150, 0.2, 320);
    this.mirrorRightCam = new THREE.PerspectiveCamera(48, 220 / 150, 0.2, 320);
    this.mirrorLeftCanvas = document.getElementById('mirror-left-canvas');
    this.mirrorRightCanvas = document.getElementById('mirror-right-canvas');
    this.mirrorContainer = document.getElementById('cabin-mirrors');

    this.mirrorTarget = new THREE.WebGLRenderTarget(220, 150);
    this.mirrorPixels = new Uint8Array(220 * 150 * 4);
    this.mirrorFrameSkip = 0;
  }

  setMode(mode, vehicleController = null) {
    this.mode = mode;
    if (this.mirrorContainer) {
      this.mirrorContainer.classList.toggle('hidden', mode !== 1);
    }
    if (vehicleController) {
      vehicleController.setFirstPersonMode(mode === 1);
    }
    if (mode === 2) {
      this.orbitYaw = 0;
      this.orbitPitch = 0.26;
    }
  }

  getModeName() {
    const names = {
      1: '🎥 CAM 1 · CABIN',
      2: '🎥 CAM 2 · SAU XE',
      3: '🎥 CAM 3 · TRÊN CAO',
      4: '🎥 CAM 4 · KHỚP NỐI'
    };
    return names[this.mode] || '🎥 CAM';
  }

  update(dt, physics, input, vehicleController = null) {
    const orbit = input.consumeOrbit();
    if (this.mode === 2) {
      if (orbit.dx !== 0 || orbit.dy !== 0) {
        this.orbitYaw -= orbit.dx * 0.0055;
        this.orbitPitch = Math.max(0.08, Math.min(1.15, this.orbitPitch + orbit.dy * 0.0045));
      }
      if (orbit.wheel !== 0) {
        this.orbitDist = Math.max(8, Math.min(30, this.orbitDist + orbit.wheel * 1.4));
      }
    }

    const yaw = physics.yaw;
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    const rx = Math.cos(yaw);
    const rz = -Math.sin(yaw);

    const targetPos = new THREE.Vector3();
    const targetLook = new THREE.Vector3();

    if (this.mode === 1) {
      // Camera 1: First-Person Driver Seat derived directly from truck.glb Box3
      // Positioned cleanly at/slightly ahead of windshield with camera.near = 0.1
      const c1 = vehicleController?.truckRig?.cam1LocalPos || { x: -0.55, y: 2.7, z: -3.4 };
      // Local +Z is (-fx, -fz), so localZ translates along (-fx * localZ, -fz * localZ)
      targetPos.set(
        physics.x + rx * c1.x - fx * c1.z,
        physics.y + c1.y,
        physics.z + rz * c1.x - fz * c1.z
      );
      targetLook.set(
        targetPos.x + fx * 40,
        targetPos.y - 1.2 + Math.sin(physics.pitch) * 40,
        targetPos.z + fz * 40
      );
      this.camera.position.copy(targetPos);
      this.camera.lookAt(targetLook);
      this._renderMirrors(physics, fx, fz, rx, rz, c1);
      return;
    }

    if (this.mode === 2) {
      const totalYaw = yaw + this.orbitYaw;
      const dist = (physics.trailer && physics.trailer.coupled) ? this.orbitDist + 3.5 : this.orbitDist;
      const horiz = dist * Math.cos(this.orbitPitch);
      const vert = 2.8 + dist * Math.sin(this.orbitPitch);

      const cx = physics.x + Math.sin(totalYaw) * horiz;
      const cz = physics.z + Math.cos(totalYaw) * horiz;
      targetPos.set(cx, physics.y + vert, cz);
      targetLook.set(physics.x + fx * 2.5, physics.y + 2.2, physics.z + fz * 2.5);
    } else if (this.mode === 3) {
      let midX = physics.x;
      let midZ = physics.z;
      if (physics.trailer && physics.trailer.coupled) {
        midX = (physics.x + physics.trailer.x) * 0.5;
        midZ = (physics.z + physics.trailer.z) * 0.5;
      }
      targetPos.set(midX + Math.sin(yaw) * 10, physics.y + 34, midZ + Math.cos(yaw) * 10);
      targetLook.set(midX, physics.y + 1.0, midZ);
    } else {
      targetPos.set(
        physics.x - rx * 6.4 + Math.sin(yaw) * 3.8,
        physics.y + 2.1,
        physics.z - rz * 6.4 + Math.cos(yaw) * 3.8
      );
      const fw = physics.getFifthWheelWorldPos();
      targetLook.set(fw.x, physics.y + 1.4, fw.z);
    }

    if (!this.initialized) {
      this.currentPos.copy(targetPos);
      this.currentLook.copy(targetLook);
      this.initialized = true;
    } else {
      const smooth = Math.min(1, dt * 8.5);
      this.currentPos.lerp(targetPos, smooth);
      this.currentLook.lerp(targetLook, smooth);
    }

    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  _renderMirrors(physics, fx, fz, rx, rz, c1) {
    this.mirrorFrameSkip = (this.mirrorFrameSkip + 1) % 3;
    if (this.mirrorFrameSkip !== 0) return;

    this._renderSingleMirror(this.mirrorLeftCam, this.mirrorLeftCanvas, physics, fx, fz, rx, rz, -1.55, c1.y);
    this._renderSingleMirror(this.mirrorRightCam, this.mirrorRightCanvas, physics, fx, fz, rx, rz, 1.55, c1.y);
  }

  _renderSingleMirror(cam, canvas, physics, fx, fz, rx, rz, sideOffset, eyeY) {
    if (!canvas) return;
    const bx = -fx;
    const bz = -fz;
    cam.position.set(
      physics.x + rx * sideOffset + fx * 2.4,
      physics.y + eyeY,
      physics.z + rz * sideOffset + fz * 2.4
    );
    cam.lookAt(
      cam.position.x + bx * 28 + rx * (sideOffset * 0.42),
      cam.position.y - 1.1,
      cam.position.z + bz * 28 + rz * (sideOffset * 0.42)
    );

    const prevTarget = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.mirrorTarget);
    this.renderer.render(this.scene, cam);
    this.renderer.readRenderTargetPixels(this.mirrorTarget, 0, 0, 220, 150, this.mirrorPixels);
    this.renderer.setRenderTarget(prevTarget);

    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(220, 150);
    const rowBytes = 220 * 4;
    for (let y = 0; y < 150; y++) {
      const srcStart = (149 - y) * rowBytes;
      const dstStart = y * rowBytes;
      imgData.data.set(this.mirrorPixels.subarray(srcStart, srcStart + rowBytes), dstStart);
    }
    ctx.putImageData(imgData, 0, 0);
  }
}
