import * as THREE from 'three';

export class TruckMeshBuilder {
  /**
   * Builds the tractor rig directly from /assets/truck.glb (no legacy blocky truck).
   * - Strips embedded GLB lights/cameras
   * - Auto-detects front vs rear wheel axis (supports both Scania angled exports & Actros +Z exports)
   *   and aligns the tractor cleanly along the game's -Z forward axis
   * - Normalizes overall length to ~6.6m via Box3 and grounds tires flush to y = 0
   * - Computes exact First-Person Camera (Cam 1) windshield anchor from normalized Box3
   * - Provides setFirstPersonMode(active) to hide obstructive cab shell and show a clean
   *   low-profile Cockpit Dashboard + Animated Steering Wheel + Wipers in Cam 1
   */
  static build(paintColor = '#1d4ed8', truckGltf = null) {
    const group = new THREE.Group();
    const exteriorGroup = new THREE.Group();
    group.add(exteriorGroup);

    const frontWheelPivots = [];
    const spinningWheels = [];
    const paintMaterials = [];
    const glassMaterials = [];

    let truckBox = new THREE.Box3(
      new THREE.Vector3(-1.3, 0, -3.3),
      new THREE.Vector3(1.3, 3.8, 3.3)
    );
    let wheelSpinSign = 1;

    if (truckGltf && truckGltf.scene) {
      const model = truckGltf.scene.clone(true);

      // Remove any embedded Blender Light/Camera nodes so they don't break scene lighting
      const toRemove = [];
      model.traverse((node) => {
        if (node.isLight || node.isCamera) toRemove.push(node);
      });
      for (const n of toRemove) n.parent?.remove(n);

      model.updateMatrixWorld(true);

      // 1. Auto-detect model forward heading from wheel nodes (Scania: elso/hatso, Actros: front/rear)
      const frontBox = new THREE.Box3();
      const rearBox = new THREE.Box3();
      let hasFront = false;
      let hasRear = false;

      model.traverse((node) => {
        if (!node.isMesh) return;
        const n = (node.name || '').toLowerCase();
        const pn = (node.parent?.name || '').toLowerCase();
        const combined = `${n} ${pn}`;

        if (combined.includes('elso') || (combined.includes('wheel') && combined.includes('front'))) {
          frontBox.union(new THREE.Box3().setFromObject(node));
          hasFront = true;
        } else if (combined.includes('hatso') || (combined.includes('wheel') && combined.includes('rear'))) {
          rearBox.union(new THREE.Box3().setFromObject(node));
          hasRear = true;
        }
      });

      let alignYaw = Math.PI;
      if (hasFront && hasRear) {
        const fCenter = frontBox.getCenter(new THREE.Vector3());
        const rCenter = rearBox.getCenter(new THREE.Vector3());
        const dx = fCenter.x - rCenter.x;
        const dz = fCenter.z - rCenter.z;
        if (Math.hypot(dx, dz) > 0.01) {
          // Rotate forward vector (dx, dz) onto game forward axis (0, -1):
          // R_y(yaw) * (sin(a), cos(a)) = (sin(a+yaw), cos(a+yaw)) = (0, -1) => a + yaw = PI => yaw = PI - atan2(dx, dz)
          alignYaw = Math.PI - Math.atan2(dx, dz);
        }
      } else {
        const rawBox = new THREE.Box3().setFromObject(model);
        const rawSize = rawBox.getSize(new THREE.Vector3());
        alignYaw = rawSize.x > rawSize.z * 1.15 ? Math.PI / 2 : Math.PI;
      }

      // 2. Apply alignment rotation FIRST, then measure TRUE axis-aligned Box3
      const alignPivot = new THREE.Group();
      alignPivot.rotation.y = alignYaw;
      alignPivot.add(model);
      alignPivot.updateMatrixWorld(true);

      const alignedBox = new THREE.Box3().setFromObject(alignPivot);
      const alignedSize = alignedBox.getSize(new THREE.Vector3());
      const alignedCenter = alignedBox.getCenter(new THREE.Vector3());

      // Normalize tractor length along Z to ~6.6m (realistic Euro semi-tractor size)
      const targetLength = 6.6;
      const scale = alignedSize.z > 0.001 ? targetLength / alignedSize.z : 1.0;

      const scaleWrapper = new THREE.Group();
      scaleWrapper.scale.setScalar(scale);
      alignPivot.position.set(-alignedCenter.x, -alignedBox.min.y, -alignedCenter.z);
      scaleWrapper.add(alignPivot);
      exteriorGroup.add(scaleWrapper);
      exteriorGroup.updateMatrixWorld(true);

      // Recompute exact final normalized Box3 in tractor local space
      truckBox = new THREE.Box3().setFromObject(exteriorGroup);

      // 3. Configure PBR shadows, environment reflections & collect paint/glass materials
      model.traverse((child) => {
        if (!child.isMesh) return;
        child.castShadow = true;
        child.receiveShadow = true;

        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of mats) {
          if (!m) continue;
          if ('envMapIntensity' in m) m.envMapIntensity = 1.2;
          const mName = (m.name || '').toLowerCase();
          if (mName.includes('car_paint') || (mName.includes('actros') && !child.name.toLowerCase().includes('wheel'))) {
            if (!paintMaterials.includes(m)) paintMaterials.push(m);
          }
          if (mName.includes('glass')) {
            if (!glassMaterials.includes(m)) glassMaterials.push(m);
          }
        }
      });

      // Hook up wheel nodes if they are individually articulated (e.g. Actros SUV_Wheel_*)
      model.traverse((node) => {
        const n = (node.name || '').toLowerCase();
        if (n.includes('suv_wheel') && !n.endsWith('_0')) {
          if (n.includes('front') && node.parent) {
            const steerPivot = new THREE.Group();
            steerPivot.position.copy(node.position);
            node.position.set(0, 0, 0);
            node.parent.add(steerPivot);
            steerPivot.add(node);
            frontWheelPivots.push(steerPivot);
            spinningWheels.push(node);
          } else if (n.includes('rear')) {
            spinningWheels.push(node);
          }
        }
      });
    }

    const size = truckBox.getSize(new THREE.Vector3());

    // Exact Cam 1 Driver Eye Position derived from truck.glb's Box3:
    // Left European driver side, driver eye height, slightly ahead of front windshield (0.14m)
    // so forward visibility is 100% clear with zero shell clipping!
    const cam1LocalPos = {
      x: -size.x * 0.20,
      y: truckBox.min.y + size.y * 0.70,
      z: truckBox.min.z - 0.14
    };

    // Lightweight First-Person Cockpit Overlay (visible ONLY in Cam 1)
    const cockpitGroup = new THREE.Group();
    cockpitGroup.visible = false;
    const dashMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.72, metalness: 0.18 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.55 });
    const gaugeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    // Dashboard cowl sitting below driver eye line
    const dashCowl = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.24, 0.58), dashMat);
    dashCowl.position.set(0, cam1LocalPos.y - 0.58, cam1LocalPos.z - 0.52);
    cockpitGroup.add(dashCowl);

    // Subtle illuminated instrument binnacle
    const gaugeStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.08), gaugeMat);
    gaugeStrip.position.set(cam1LocalPos.x, cam1LocalPos.y - 0.44, cam1LocalPos.z - 0.56);
    gaugeStrip.rotation.x = -0.35;
    cockpitGroup.add(gaugeStrip);

    // Animated Steering Wheel directly in front of driver seat
    const steeringPivot = new THREE.Group();
    steeringPivot.position.set(cam1LocalPos.x, cam1LocalPos.y - 0.39, cam1LocalPos.z - 0.44);
    steeringPivot.rotation.x = 0.48;
    const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.024, 10, 22), dashMat);
    const wheelSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.025), trimMat);
    const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 12), trimMat);
    wheelHub.rotation.x = Math.PI / 2;
    steeringPivot.add(wheelRim, wheelSpoke, wheelHub);
    cockpitGroup.add(steeringPivot);

    // Subtle left & right A-pillars framing the windshield
    for (const sx of [-1.05, 1.05]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.25, 0.08), dashMat);
      pillar.position.set(sx, cam1LocalPos.y + 0.05, cam1LocalPos.z - 0.72);
      cockpitGroup.add(pillar);
    }

    // Animated Windshield Wipers mounted at bottom of Cam 1 windshield
    const wipers = [];
    for (const wx of [-0.42, 0.42]) {
      const pivot = new THREE.Group();
      pivot.position.set(wx, cam1LocalPos.y - 0.48, cam1LocalPos.z - 0.76);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.62, 0.02), dashMat);
      blade.position.set(0, 0.31, 0);
      pivot.add(blade);
      cockpitGroup.add(pivot);
      wipers.push(pivot);
    }
    group.add(cockpitGroup);

    // Functional Headlight SpotLight + LEDs aligned dynamically to truckBox front & rear
    const frontZ = truckBox.min.z - 0.03;
    const rearZ = truckBox.max.z + 0.03;
    const halfW = Math.min(1.18, size.x * 0.42);

    const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    for (const lx of [-halfW * 0.85, halfW * 0.85]) {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.16, 0.05), headlightMat);
      lamp.position.set(lx, 0.96, frontZ);
      exteriorGroup.add(lamp);
    }

    const headBeam = new THREE.SpotLight(0xfffbeb, 0, 105, Math.PI / 4, 0.42, 1.15);
    headBeam.position.set(0, 1.5, frontZ);
    const beamTarget = new THREE.Object3D();
    beamTarget.position.set(0, 0.15, frontZ - 38);
    group.add(headBeam, beamTarget);
    headBeam.target = beamTarget;

    const brakeMat = new THREE.MeshBasicMaterial({ color: 0x7f1d1d });
    const leftSigMat = new THREE.MeshBasicMaterial({ color: 0x78350f });
    const rightSigMat = new THREE.MeshBasicMaterial({ color: 0x78350f });

    for (const rx of [-halfW * 0.82, halfW * 0.82]) {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.05), brakeMat);
      tail.position.set(rx, 0.88, rearZ);
      exteriorGroup.add(tail);
    }
    const sigFL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.06), leftSigMat);
    sigFL.position.set(-halfW, 0.96, frontZ);
    const sigRL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.05), leftSigMat);
    sigRL.position.set(-halfW, 0.88, rearZ);

    const sigFR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.06), rightSigMat);
    sigFR.position.set(halfW, 0.96, frontZ);
    const sigRR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.05), rightSigMat);
    sigRR.position.set(halfW, 0.88, rearZ);
    exteriorGroup.add(sigFL, sigRL, sigFR, sigRR);

    return {
      group,
      exteriorGroup,
      cockpitGroup,
      truckBox,
      cam1LocalPos,
      wheelSpinSign,
      steeringPivot,
      frontWheelPivots,
      spinningWheels,
      wipers,
      headBeam,
      headlightMat,
      brakeMat,
      leftSigMat,
      rightSigMat,
      setFirstPersonMode(active) {
        // Hide exterior shell in Cam 1 so opaque cab/glass never blocks forward vision;
        // show sleek cockpit dashboard + steering wheel; restore full exterior in Cam 2/3/4
        exteriorGroup.visible = !active;
        cockpitGroup.visible = active;
        for (const gm of glassMaterials) {
          gm.transparent = active;
          gm.opacity = active ? 0.15 : 1.0;
          gm.needsUpdate = true;
        }
      },
      setPaintColor(hex) {
        const col = new THREE.Color(hex);
        for (const m of paintMaterials) {
          if (m.color) m.color.copy(col);
        }
      }
    };
  }
}
