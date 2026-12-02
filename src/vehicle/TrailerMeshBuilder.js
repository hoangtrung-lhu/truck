import * as THREE from 'three';

export class TrailerMeshBuilder {
  /**
   * Builds a PBR Semi-Trailer.
   * Uses external /assets/trailer.glb if provided (with full castShadow/receiveShadow & auto-fit),
   * or falls back to realistic MeshStandardMaterial cargo trailers matching category.
   */
  static build(category = 'standard', colorHex = '#2563eb', trailerGltf = null) {
    if (trailerGltf && trailerGltf.scene) {
      return TrailerMeshBuilder._buildFromGltf(trailerGltf);
    }
    return TrailerMeshBuilder._buildProceduralPBR(category, colorHex);
  }

  static _buildFromGltf(trailerGltf) {
    const group = new THREE.Group();
    const model = trailerGltf.scene.clone(true);

    model.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of mats) {
          if (m && 'envMapIntensity' in m) m.envMapIntensity = 1.15;
        }
      }
    });

    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxHoriz = Math.max(size.x, size.z, 0.001);
    const scale = 11.4 / maxHoriz;
    const wrapper = new THREE.Group();
    wrapper.rotation.y = size.x > size.z * 1.15 ? Math.PI / 2 : 0;
    wrapper.scale.setScalar(scale);
    model.position.set(-center.x, -box.min.y, -center.z);
    wrapper.add(model);
    group.add(wrapper);

    // Retractable landing gear & rear signal overlays
    const chassisMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.6 });
    const landingGear = new THREE.Group();
    for (const sx of [-0.85, 0.85]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.05, 0.16), chassisMat);
      leg.position.set(sx, 0.52, -2.5);
      landingGear.add(leg);
    }
    group.add(landingGear);

    const brakeMat = new THREE.MeshBasicMaterial({ color: 0x7f1d1d });
    const leftSigMat = new THREE.MeshBasicMaterial({ color: 0x78350f });
    const rightSigMat = new THREE.MeshBasicMaterial({ color: 0x78350f });
    for (const rx of [-0.92, 0.92]) {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.08), brakeMat);
      tail.position.set(rx, 1.15, 5.75);
      group.add(tail);
    }

    return {
      group,
      landingGear,
      spinningWheels: [],
      brakeMat,
      leftSigMat,
      rightSigMat,
      setLandingGear(down) {
        landingGear.visible = down;
      }
    };
  }

  static _buildProceduralPBR(category = 'standard', colorHex = '#2563eb') {
    const group = new THREE.Group();
    const chassisMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.58, metalness: 0.55 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.92, metalness: 0.04 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.88 });

    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.34, 11.4), chassisMat);
    frame.position.set(0, 1.18, 0.1);
    frame.castShadow = true;
    frame.receiveShadow = true;
    group.add(frame);

    // Side underrun guard rails
    const railMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.35, metalness: 0.72 });
    for (const sx of [-1.22, 1.22]) {
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 4.8), railMat);
      guard.position.set(sx, 0.78, 0.2);
      guard.castShadow = true;
      group.add(guard);
    }

    const kingpin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.32, 10),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.7 })
    );
    kingpin.position.set(0, 0.92, -4.6);
    group.add(kingpin);

    const landingGear = new THREE.Group();
    for (const sx of [-0.85, 0.85]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.05, 0.16), chassisMat);
      leg.position.set(sx, 0.52, -2.5);
      leg.castShadow = true;
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.38), chassisMat);
      foot.position.set(sx, 0.04, -2.5);
      landingGear.add(leg, foot);
    }
    group.add(landingGear);

    if (category === 'hazmat') {
      // Polished Chrome Fuel Tanker reflecting HDRI Sky!
      const tankGeo = new THREE.CylinderGeometry(1.18, 1.18, 10.6, 22);
      tankGeo.rotateX(Math.PI / 2);
      const tankMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.92 });
      const tank = new THREE.Mesh(tankGeo, tankMat);
      tank.position.set(0, 2.48, 0.1);
      tank.castShadow = true;
      tank.receiveShadow = true;
      group.add(tank);

      const stripeGeo = new THREE.CylinderGeometry(1.2, 1.2, 2.2, 22);
      stripeGeo.rotateX(Math.PI / 2);
      const stripe = new THREE.Mesh(
        stripeGeo,
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.35 })
      );
      stripe.position.set(0, 2.48, 0.1);
      group.add(stripe);
    } else if (category === 'heavy') {
      const cargoBase = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 2.1, 6.2),
        new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.42, metalness: 0.55 })
      );
      cargoBase.position.set(0, 2.4, 0.0);
      cargoBase.castShadow = true;
      cargoBase.receiveShadow = true;
      group.add(cargoBase);

      const coreMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.36, metalness: 0.78 });
      for (const cz of [-3.9, 3.9]) {
        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 2.7, 14), coreMat);
        core.position.set(0, 2.7, cz);
        core.castShadow = true;
        group.add(core);
      }
    } else if (category === 'fragile') {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 2.75, 11.2),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.38, metalness: 0.18 })
      );
      box.position.set(0, 2.72, 0.1);
      box.castShadow = true;
      box.receiveShadow = true;
      group.add(box);

      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(2.54, 0.45, 11.24),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.25 })
      );
      stripe.position.set(0, 2.65, 0.1);
      group.add(stripe);
    } else {
      const container = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 2.7, 11.2),
        new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.48, metalness: 0.38 })
      );
      container.position.set(0, 2.7, 0.1);
      container.castShadow = true;
      container.receiveShadow = true;
      group.add(container);

      const topTrim = new THREE.Mesh(
        new THREE.BoxGeometry(2.54, 0.16, 11.24),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.5 })
      );
      topTrim.position.set(0, 4.02, 0.1);
      group.add(topTrim);
    }

    const brakeMat = new THREE.MeshBasicMaterial({ color: 0x7f1d1d });
    const leftSigMat = new THREE.MeshBasicMaterial({ color: 0x78350f });
    const rightSigMat = new THREE.MeshBasicMaterial({ color: 0x78350f });

    for (const rx of [-0.92, 0.92]) {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.08), brakeMat);
      tail.position.set(rx, 1.15, 5.82);
      group.add(tail);
    }
    const sigL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.08), leftSigMat);
    sigL.position.set(-1.16, 1.15, 5.82);
    const sigR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.08), rightSigMat);
    sigR.position.set(1.16, 1.15, 5.82);
    group.add(sigL, sigR);

    const wheelGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.34, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.36, 12);
    rimGeo.rotateZ(Math.PI / 2);
    const spinningWheels = [];

    for (const rz of [3.55, 4.75]) {
      for (const sx of [-1.1, 1.1]) {
        const wg = new THREE.Group();
        const tire = new THREE.Mesh(wheelGeo, tireMat);
        tire.castShadow = true;
        wg.add(tire, new THREE.Mesh(rimGeo, rimMat));
        wg.position.set(sx, 0.5, rz);
        group.add(wg);
        spinningWheels.push(wg);
      }
    }

    return {
      group,
      landingGear,
      spinningWheels,
      brakeMat,
      leftSigMat,
      rightSigMat,
      setLandingGear(down) {
        landingGear.visible = down;
      }
    };
  }
}
