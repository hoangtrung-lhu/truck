// Aligned directly to the 3x3 tiled CCity Building Set 1 (tile size: 558m x 234m)
// Wide-open boulevards run along Z = -234, 0, +234 and X = -558, 0, +558 with road surface flush at Y = 0.

export const CITY_TILE_CONFIG = {
  scale: 0.01,       // Converts cm -> meters (18m wide 2-lane avenues, 15-31m skyscrapers)
  gridX: 3,          // 3x3 seamless tiled metropolis (1674m x 702m)
  gridZ: 3,
  // Shifts tile (0,0) so its open E-W boulevard lands at Z = 0 and N-S avenue lands at X = 0
  anchorOffsetX: -243,
  anchorOffsetZ: -72
};

export const WORLD_BOUNDS = {
  minX: -760,
  maxX: 760,
  minZ: -380,
  maxZ: 380
};

export const ROAD_WIDTH = 18;
export const LANE_OFFSET = 4.5; // Right-hand European traffic offset from centerline

// Road graph intersections matching the 3x3 tiled city avenues
export const GRAPH_NODES = {
  NW: { id: 'NW', x: -558, z: -234, hasTrafficLight: false },
  N:  { id: 'N',  x: 0,    z: -234, hasTrafficLight: true },
  NE: { id: 'NE', x: 558,  z: -234, hasTrafficLight: false },
  W:  { id: 'W',  x: -558, z: 0,    hasTrafficLight: false },
  C:  { id: 'C',  x: 0,    z: 0,    hasTrafficLight: true },
  E:  { id: 'E',  x: 558,  z: 0,    hasTrafficLight: false },
  SW: { id: 'SW', x: -558, z: 234,  hasTrafficLight: false },
  S:  { id: 'S',  x: 0,    z: 234,  hasTrafficLight: true },
  SE: { id: 'SE', x: 558,  z: 234,  hasTrafficLight: false },

  // Depot & POI access nodes on avenue centerlines
  D_EURO:   { id: 'D_EURO',   x: -110, z: 0,    hasTrafficLight: false },
  D_NORDIC: { id: 'D_NORDIC', x: -558, z: -130, hasTrafficLight: false },
  D_PORT:   { id: 'D_PORT',   x: 150,  z: 234,  hasTrafficLight: false },
  D_ALPINE: { id: 'D_ALPINE', x: 150,  z: -234, hasTrafficLight: false },
  P_GAS:    { id: 'P_GAS',    x: 110,  z: 0,    hasTrafficLight: false },
  P_REST:   { id: 'P_REST',   x: -160, z: 234,  hasTrafficLight: false }
};

export const ROAD_SEGMENTS = [
  // North City Expressway (Z = -234)
  { from: 'NW', to: 'N', speedLimit: 80, zone: 'Cao tốc Bắc', name: 'Đại lộ Bắc' },
  { from: 'N', to: 'D_ALPINE', speedLimit: 80, zone: 'Khu Bắc Alpine', name: 'Đại lộ Bắc' },
  { from: 'D_ALPINE', to: 'NE', speedLimit: 80, zone: 'Khu Bắc Alpine', name: 'Đại lộ Bắc' },

  // Central Downtown Boulevard (Z = 0)
  { from: 'W', to: 'D_EURO', speedLimit: 50, zone: 'Trung tâm', name: 'Đại lộ Trung tâm' },
  { from: 'D_EURO', to: 'C', speedLimit: 50, zone: 'Trung tâm', name: 'Đại lộ Trung tâm' },
  { from: 'C', to: 'P_GAS', speedLimit: 50, zone: 'Trung tâm', name: 'Đại lộ Trung tâm' },
  { from: 'P_GAS', to: 'E', speedLimit: 60, zone: 'Phía Đông', name: 'Đại lộ Đông' },

  // South Commercial Ring Road (Z = 234)
  { from: 'SW', to: 'P_REST', speedLimit: 60, zone: 'Khu Nam', name: 'Đường Vành đai Nam' },
  { from: 'P_REST', to: 'S', speedLimit: 60, zone: 'Khu Nam', name: 'Đường Vành đai Nam' },
  { from: 'S', to: 'D_PORT', speedLimit: 60, zone: 'Kho Cảng Nam', name: 'Đường Vành đai Nam' },
  { from: 'D_PORT', to: 'SE', speedLimit: 60, zone: 'Kho Cảng Nam', name: 'Đường Vành đai Nam' },

  // West Industrial Avenue (X = -558)
  { from: 'NW', to: 'D_NORDIC', speedLimit: 70, zone: 'KCN Tây', name: 'Trục Tây' },
  { from: 'D_NORDIC', to: 'W', speedLimit: 70, zone: 'KCN Tây', name: 'Trục Tây' },
  { from: 'W', to: 'SW', speedLimit: 70, zone: 'KCN Tây', name: 'Trục Tây' },

  // Central North-South Avenue (X = 0)
  { from: 'N', to: 'C', speedLimit: 50, zone: 'Trung tâm', name: 'Trục Bắc-Nam' },
  { from: 'C', to: 'S', speedLimit: 50, zone: 'Trung tâm', name: 'Trục Bắc-Nam' },

  // East Expressway (X = 558)
  { from: 'NE', to: 'E', speedLimit: 80, zone: 'Cao tốc Đông', name: 'Trục Đông' },
  { from: 'E', to: 'SE', speedLimit: 80, zone: 'Cao tốc Đông', name: 'Trục Đông' }
];

// Cargo Depots positioned cleanly in the wide open city plazas (zero building overlap)
export const DEPOTS = [
  {
    id: 'eurologix',
    name: 'Kho EuroLogix Trung Tâm',
    shortName: 'EuroLogix',
    zone: 'Trung tâm',
    accessNode: 'D_EURO',
    yard: { minX: -145, maxX: -75, minZ: 12, maxZ: 56 },
    bay: { x: -110, z: 34, yaw: 0 } // faces North (-Z) toward Central Blvd Z = 0
  },
  {
    id: 'nordic_timber',
    name: 'KCN Gỗ & Thép Nordic',
    shortName: 'KCN Nordic',
    zone: 'KCN Tây',
    accessNode: 'D_NORDIC',
    yard: { minX: -544, maxX: -506, minZ: -162, maxZ: -98 },
    bay: { x: -524, z: -130, yaw: Math.PI / 2 } // faces West (-X) toward X = -558
  },
  {
    id: 'baltic_port',
    name: 'Trung Tâm Logistics Nam',
    shortName: 'Kho Nam Baltic',
    zone: 'Kho Cảng Nam',
    accessNode: 'D_PORT',
    yard: { minX: 112, maxX: 188, minZ: 248, maxZ: 292 },
    bay: { x: 150, z: 268, yaw: 0 } // faces North (-Z) toward Z = 234
  },
  {
    id: 'alpine_fuel',
    name: 'Kho Nhiên Liệu Bắc Alpine',
    shortName: 'Kho Bắc Alpine',
    zone: 'Khu Bắc Alpine',
    accessNode: 'D_ALPINE',
    yard: { minX: 112, maxX: 188, minZ: -218, maxZ: -176 },
    bay: { x: 150, z: -198, yaw: 0 } // faces North (-Z) toward Z = -234
  }
];

// Utility POIs (2 Gas Stations using gas_station.glb, Repair Garage, Rest Stop)
export const UTILITY_POIS = [
  {
    id: 'gas_station_central',
    type: 'fuel',
    name: 'Trạm Xăng EuroFuel Trung Tâm',
    icon: '⛽',
    x: 110,
    z: 32,
    yaw: 0,
    radius: 16,
    accessNode: 'P_GAS',
    color: '#22c55e'
  },
  {
    id: 'gas_station_north',
    type: 'fuel',
    name: 'Trạm Xăng Cao Tốc Bắc',
    icon: '⛽',
    x: -240,
    z: -202,
    yaw: Math.PI,
    radius: 16,
    accessNode: 'N',
    color: '#22c55e'
  },
  {
    id: 'garage',
    type: 'garage',
    name: 'Gara Sửa Chữa & Độ Xe TruckTech',
    icon: '🔧',
    x: -200,
    z: 28,
    radius: 15,
    accessNode: 'D_EURO',
    color: '#f59e0b'
  },
  {
    id: 'rest_stop',
    type: 'rest',
    name: 'Trạm Dừng Nghỉ Cao Tốc',
    icon: '🛏️',
    x: -160,
    z: 262,
    radius: 15,
    accessNode: 'P_REST',
    color: '#8b5cf6'
  }
];

export const SPEED_CAMERAS = [
  { id: 'cam1', x: -240, z: -222, axis: 'x', limit: 80 },
  { id: 'cam2', x: 14, z: 120, axis: 'z', limit: 50 },
  { id: 'cam3', x: 544, z: 120, axis: 'z', limit: 80 }
];

// Player starts right on Central Boulevard (Z = 4.5, right-hand Eastbound lane) facing East (-Math.PI/2)
export const PLAYER_SPAWN = {
  x: -55,
  z: 4.5,
  yaw: -Math.PI / 2
};

// City road surface sits flush at y = 0.00 everywhere
export function getTerrainHeight() {
  return 0;
}

export function getTerrainSlope() {
  return 0;
}

export function getRoadInfoAt(x, z) {
  let bestDist = Infinity;
  let best = { speedLimit: 50, zone: 'Nội đô', onRoad: false };

  for (const seg of ROAD_SEGMENTS) {
    const a = GRAPH_NODES[seg.from];
    const b = GRAPH_NODES[seg.to];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const lenSq = dx * dx + dz * dz;
    let t = ((x - a.x) * dx + (z - a.z) * dz) / lenSq;
    t = Math.max(0, Math.min(1, t));
    const px = a.x + t * dx;
    const pz = a.z + t * dz;
    const dist = Math.hypot(x - px, z - pz);
    if (dist < bestDist) {
      bestDist = dist;
      if (dist <= ROAD_WIDTH * 0.9) {
        best = { speedLimit: seg.speedLimit, zone: seg.zone, onRoad: true, seg };
      } else {
        best = { speedLimit: 40, zone: seg.zone, onRoad: false, seg };
      }
    }
  }
  return best;
}
