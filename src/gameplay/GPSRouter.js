import { GRAPH_NODES, ROAD_SEGMENTS } from '../world/MapData.js';

export class GPSRouter {
  constructor() {
    this.adj = {};
    for (const id of Object.keys(GRAPH_NODES)) this.adj[id] = [];
    for (const seg of ROAD_SEGMENTS) {
      const a = GRAPH_NODES[seg.from];
      const b = GRAPH_NODES[seg.to];
      const dist = Math.hypot(b.x - a.x, b.z - a.z);
      this.adj[seg.from].push({ to: seg.to, dist, speedLimit: seg.speedLimit });
      this.adj[seg.to].push({ to: seg.from, dist, speedLimit: seg.speedLimit });
    }
  }

  findNearestNodeId(x, z) {
    let bestId = 'C';
    let bestDist = Infinity;
    for (const n of Object.values(GRAPH_NODES)) {
      const d = Math.hypot(n.x - x, n.z - z);
      if (d < bestDist) {
        bestDist = d;
        bestId = n.id;
      }
    }
    return bestId;
  }

  computeRoute(fromX, fromZ, targetX, targetZ, targetNodeId = null) {
    const startId = this.findNearestNodeId(fromX, fromZ);
    const endId = targetNodeId || this.findNearestNodeId(targetX, targetZ);

    // Dijkstra shortest path
    const distMap = {};
    const prevMap = {};
    const unvisited = new Set(Object.keys(GRAPH_NODES));

    for (const id of unvisited) distMap[id] = Infinity;
    distMap[startId] = 0;

    while (unvisited.size > 0) {
      let cur = null;
      let minD = Infinity;
      for (const id of unvisited) {
        if (distMap[id] < minD) {
          minD = distMap[id];
          cur = id;
        }
      }
      if (!cur || cur === endId) break;
      unvisited.delete(cur);

      for (const edge of this.adj[cur]) {
        if (!unvisited.has(edge.to)) continue;
        const alt = distMap[cur] + edge.dist;
        if (alt < distMap[edge.to]) {
          distMap[edge.to] = alt;
          prevMap[edge.to] = cur;
        }
      }
    }

    const nodePath = [];
    let u = endId;
    while (u) {
      nodePath.unshift(u);
      if (u === startId) break;
      u = prevMap[u];
    }

    const points = [{ x: fromX, z: fromZ }];
    // Skip first graph node if player is already past it heading toward nodePath[1]
    const startIdx = nodePath.length > 1 ? 0 : 0;
    for (let i = startIdx; i < nodePath.length; i++) {
      const n = GRAPH_NODES[nodePath[i]];
      points.push({ x: n.x, z: n.z });
    }
    points.push({ x: targetX, z: targetZ });

    // Compute total route length in meters
    let totalMeters = 0;
    for (let i = 0; i < points.length - 1; i++) {
      totalMeters += Math.hypot(points[i + 1].x - points[i].x, points[i + 1].z - points[i].z);
    }

    // Scale display km nicely (100m world = 1.0 km ETS2 scale for satisfying trips)
    const displayKm = totalMeters / 100;
    const avgSpeedMs = 15.5; // ~56 km/h average
    const etaSec = totalMeters / avgSpeedMs;

    return { points, totalMeters, displayKm, etaSec };
  }
}
