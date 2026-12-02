import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

const AI_CAR_URLS = [
  '/assets/real_racing_3_2016_alfa_romeo_giulietta_tcr.glb',
  '/assets/2018_alfa_romeo_4c_type_960.glb',
  '/assets/2016_alfa_romeo_4c_spider.glb',
  '/assets/2021_alfa_romeo_giulia_gtam_centro_stile.glb'
];

export class AssetManager {
  constructor(renderer) {
    this.renderer = renderer;
    this.pmremGenerator = new THREE.PMREMGenerator(renderer);
    this.pmremGenerator.compileEquirectangularShader();

    this.rgbeLoader = new RGBELoader();
    this.exrLoader = new EXRLoader();
    this.textureLoader = new THREE.TextureLoader();

    // Configure GLTFLoader with local offline DRACOLoader
    this.dracoLoader = new DRACOLoader();
    this.dracoLoader.setDecoderPath('/assets/draco/');
    this.gltfLoader = new GLTFLoader();
    this.gltfLoader.setDRACOLoader(this.dracoLoader);

    this.maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    this.assets = {
      skyHdr: null,
      skyEnvMap: null,
      skyAltExr: null,
      skyAltEnvMap: null,
      cityGltf: null,
      truckGltf: null,
      trailerGltf: null,
      treesPackGltf: null,
      gasStationGltf: null,
      aiCarGltfs: [],
      roadTextures: null,
      grassTextures: null
    };
  }

  async loadAll(onProgress = () => {}) {
    let completed = 0;
    const totalSteps = 10;
    const tick = (label) => {
      completed += 1;
      onProgress(Math.min(100, Math.round((completed / totalSteps) * 100)), label);
    };

    // 1. Primary HDRI Sky
    const hdrRes = await this._loadHDR('/assets/sky.hdr');
    if (hdrRes) {
      this.assets.skyHdr = hdrRes.texture;
      this.assets.skyEnvMap = hdrRes.envMap;
    }
    tick('Đã nạp bầu trời HDRI');

    // 2. Alternate EXR Sky
    const exrRes = await this._loadEXR('/assets/sky_alt.exr');
    if (exrRes) {
      this.assets.skyAltExr = exrRes.texture;
      this.assets.skyAltEnvMap = exrRes.envMap;
    }
    tick('Đã nạp bầu trời phụ EXR');

    // 3. Modular City Block (/assets/city.glb)
    this.assets.cityGltf = await this._loadGLTF('/assets/city.glb');
    tick('Đã nạp khối thành phố 3D');

    // 4. Truck GLB (/assets/truck.glb)
    this.assets.truckGltf = await this._loadGLTF('/assets/truck.glb');
    tick('Đã nạp đầu kéo 3D');

    // 5. Summer Trees Pack (/assets/lodbillboard_summer_trees_pack.glb)
    this.assets.treesPackGltf = await this._loadGLTF('/assets/lodbillboard_summer_trees_pack.glb');
    tick('Đã nạp bộ cây xanh 3D');

    // 6. Gas Station (/assets/gas_station.glb)
    this.assets.gasStationGltf = await this._loadGLTF('/assets/gas_station.glb');
    tick('Đã nạp trạm xăng 3D');

    // 7. Preload all 4 AI Traffic Car GLBs once
    const carResults = await Promise.all(AI_CAR_URLS.map((url) => this._loadGLTF(url)));
    this.assets.aiCarGltfs = carResults.filter(Boolean);
    tick(`Đã nạp trước ${this.assets.aiCarGltfs.length}/4 mẫu xe giao thông AI`);

    // 8. Optional Trailer GLB
    this.assets.trailerGltf = await this._loadGLTF('/assets/trailer.glb');
    tick('Kiểm tra rơ-moóc 3D');

    // 9. PBR Road & Grass Textures
    const [roadTex, grassTex] = await Promise.all([
      this._loadPBRSet('/assets/textures/road', ['png', 'jpg']),
      this._loadPBRSet('/assets/textures/grass', ['jpg', 'png'])
    ]);
    this.assets.roadTextures = roadTex;
    this.assets.grassTextures = grassTex;
    tick('Đã nạp vật liệu PBR đường & cỏ');

    // 10. Done
    tick('Hoàn tất khởi tạo thế giới 3D!');
    return this.assets;
  }

  async _loadHDR(url) {
    try {
      const texture = await this.rgbeLoader.loadAsync(url);
      texture.mapping = THREE.EquirectangularReflectionMapping;
      const envMap = this.pmremGenerator.fromEquirectangular(texture).texture;
      return { texture, envMap };
    } catch {
      return null;
    }
  }

  async _loadEXR(url) {
    try {
      const texture = await this.exrLoader.loadAsync(url);
      texture.mapping = THREE.EquirectangularReflectionMapping;
      const envMap = this.pmremGenerator.fromEquirectangular(texture).texture;
      return { texture, envMap };
    } catch {
      return null;
    }
  }

  async _loadGLTF(url) {
    try {
      return await this.gltfLoader.loadAsync(url);
    } catch {
      return null;
    }
  }

  async _loadPBRSet(basePath, extensions = ['jpg', 'png']) {
    const loadMap = async (name, isColor) => {
      for (const ext of extensions) {
        const tex = await this._tryLoadTexture(`${basePath}/${name}.${ext}`, isColor);
        if (tex) return tex;
      }
      return null;
    };

    const [map, normalMap, roughnessMap, aoMap] = await Promise.all([
      loadMap('color', true),
      loadMap('normal', false),
      loadMap('roughness', false),
      loadMap('ao', false)
    ]);

    return { map, normalMap, roughnessMap, aoMap };
  }

  async _tryLoadTexture(url, isColor = false) {
    try {
      const tex = await this.textureLoader.loadAsync(url);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = this.maxAnisotropy;
      tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      tex.needsUpdate = true;
      return tex;
    } catch {
      return null;
    }
  }

  dispose() {
    this.pmremGenerator.dispose();
    this.dracoLoader.dispose();
  }
}
