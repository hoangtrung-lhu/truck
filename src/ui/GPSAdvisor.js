import { GRAPH_NODES, ROAD_SEGMENTS, DEPOTS, UTILITY_POIS } from '../world/MapData.js';

export class GPSAdvisor {
  constructor() {
    this.canvas = document.getElementById('gps-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.elSpeedLimit = document.getElementById('gps-speed-limit');
    this.elDest = document.getElementById('gps-dest');
    this.elDist = document.getElementById('gps-dist');
    this.elEta = document.getElementById('gps-eta');
    this.elZone = document.getElementById('gps-zone');
  }

  update(physics, roadInfo, activeRoute, targetInfo, trafficVehicles) {
    // Header metrics
    this.elSpeedLimit.textContent = String(roadInfo.speedLimit);
    this.elZone.textContent = roadInfo.zone;

    if (targetInfo && activeRoute) {
      this.elDest.textContent = targetInfo.label;
      this.elDist.textContent = `${activeRoute.displayKm.toFixed(1)} km`;
      const mins = Math.floor(activeRoute.etaSec / 60);
      const secs = Math.floor(activeRoute.etaSec % 60);
      this.elEta.textContent = `ETA ${mins}:${String(secs).padStart(2, '0')}`;
    } else {
      this.elDest.textContent = 'Tự do lái xe · [J] nhận đơn';
      this.elDist.textContent = '-- km';
      this.elEta.textContent = '--:--';
    }

    // Draw heading-up GPS map
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const scale = 0.34; // pixels per world meter for sprawling 3x3 tiled city

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w * 0.5, h * 0.66);
    // Rotate map so truck heading always points UP on GPS
    // Forward is (-sin(yaw), -cos(yaw)); rotating canvas by +yaw aligns truck nose to -Y (up)
    ctx.rotate(physics.yaw);
    ctx.scale(scale, scale);
    ctx.translate(-physics.x, -physics.z);

    // Draw depot concrete yards
    ctx.fillStyle = '#1e293b';
    for (const d of DEPOTS) {
      ctx.fillRect(d.yard.minX, d.yard.minZ, d.yard.maxX - d.yard.minX, d.yard.maxZ - d.yard.minZ);
    }

    // Draw road network
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const seg of ROAD_SEGMENTS) {
      const a = GRAPH_NODES[seg.from];
      const b = GRAPH_NODES[seg.to];
      ctx.moveTo(a.x, a.z);
      ctx.lineTo(b.x, b.z);
    }
    ctx.stroke();

    // Draw active GPS route highlighted in bright cyan/amber
    if (activeRoute && activeRoute.points.length >= 2) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 8;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(activeRoute.points[0].x, activeRoute.points[0].z);
      for (let i = 1; i < activeRoute.points.length; i++) {
        ctx.lineTo(activeRoute.points[i].x, activeRoute.points[i].z);
      }
      ctx.stroke();
    }

    // Draw Depot dots
    for (const d of DEPOTS) {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(d.bay.x, d.bay.z, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw Utility POI dots
    for (const poi of UTILITY_POIS) {
      ctx.fillStyle = poi.color;
      ctx.beginPath();
      ctx.arc(poi.x, poi.z, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw active destination pulsing beacon
    if (targetInfo) {
      const pulse = 9 + Math.sin(performance.now() * 0.008) * 3.5;
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(targetInfo.x, targetInfo.z, pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw AI traffic vehicles
    ctx.fillStyle = '#fde047';
    for (const tv of trafficVehicles) {
      ctx.beginPath();
      ctx.arc(tv.x, tv.z, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw trailer if present
    if (physics.trailer) {
      ctx.save();
      ctx.translate(physics.trailer.x, physics.trailer.z);
      ctx.rotate(-physics.trailer.yaw);
      ctx.fillStyle = physics.trailer.coupled ? '#38bdf8' : '#f59e0b';
      ctx.fillRect(-3.2, -7.5, 6.4, 15.0);
      ctx.restore();
    }

    ctx.restore();

    // Draw Player Truck Arrow at fixed GPS anchor
    ctx.save();
    ctx.translate(w * 0.5, h * 0.66);
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(7, 8);
    ctx.lineTo(0, 4);
    ctx.lineTo(-7, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}
