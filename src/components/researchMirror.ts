import { contour } from "./printContours";

type Vector = { x: number; y: number; z: number };
type Vertex = Vector & { band: number; normal: Vector };
type Face = {
  a: Vertex;
  b: Vertex;
  c: Vertex;
  normal: Vector;
  u: Vector;
  v: Vector;
};
type Impact = Vector & { facet: Vector; normal: Vector; band: number };

const dot = (a: Vector, b: Vector) => a.x * b.x + a.y * b.y + a.z * b.z;
const subtract = (a: Vector, b: Vector) => ({
  x: a.x - b.x,
  y: a.y - b.y,
  z: a.z - b.z,
});
const cross = (a: Vector, b: Vector) => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x,
});
const multiply = (a: Vector, n: number) => ({
  x: a.x * n,
  y: a.y * n,
  z: a.z * n,
});
const unit = (a: Vector) => multiply(a, 1 / Math.hypot(a.x, a.y, a.z));
const tau = 2 * Math.PI;

type Tile = { faces: Face[]; low: Vector; high: Vector };
function makeShell() {
  const tiles = new Map<number, Tile>();
  let tile: Tile;
  const vertex = (x: number, y: number, z: number, band: number): Vertex => ({
    x,
    y,
    z,
    band,
    normal: { x: 0, y: 0, z: 0 },
  });
  function triangle(a: Vertex, b: Vertex, c: Vertex) {
    const ab = subtract(b, a),
      ac = subtract(c, a),
      area = cross(ab, ac);
    for (const p of [a, b, c]) {
      p.normal.x += area.x;
      p.normal.y += area.y;
      p.normal.z += area.z;
    }
    const inv = 1 / dot(area, area);
    for (const p of [a, b, c])
      for (const key of ["x", "y", "z"] as const) {
        tile.low[key] = Math.min(tile.low[key], p[key]);
        tile.high[key] = Math.max(tile.high[key], p[key]);
      }
    tile.faces.push({
      a,
      b,
      c,
      normal: unit(area),
      u: multiply(cross(ac, area), inv),
      v: multiply(cross(area, ab), inv),
    });
  }
  const slices = 96,
    rings = 36;
  // Both skins meet at the same rim. Each ridge tracks an engraved band.
  const rim = Array.from({ length: slices }, (_, i) => {
    const [x, y] = contour("research", i / slices, 1);
    return vertex(x, y, 0, 1);
  });
  for (const side of [1, -1]) {
    const center = vertex(340, 260, side * 46, 0);
    let previous: Vertex[] = [];
    for (let j = 1; j <= rings; j++) {
      const r = j / rings,
        band = (r * 205 - 32) / 173;
      const ring =
        j === rings
          ? rim
          : Array.from({ length: slices }, (_, i) => {
              const t = i / slices,
                [cx, cy] = contour("research", t, Math.max(0, band));
              const cap = Math.min(1, (r * 205) / 32);
              const depth =
                Math.sqrt(1 - r * r) *
                (46 +
                  24 *
                    Math.sin(
                      5 * tau * r + 0.8 * Math.sin(7 * tau * t - 4 * r)
                    ) *
                    Math.min(1, 3 * r));
              return vertex(
                340 + (cx - 340) * cap,
                260 + (cy - 260) * cap,
                side * depth,
                Math.max(0, band)
              );
            });
      for (let i = 0; i < slices; i++) {
        const key =
          (side + 1) * 10000 +
          Math.floor((j - 1) / 4) * 100 +
          Math.floor(i / 8);
        tile = tiles.get(key) ?? {
          faces: [],
          low: { x: Infinity, y: Infinity, z: Infinity },
          high: { x: -Infinity, y: -Infinity, z: -Infinity },
        };
        tiles.set(key, tile);
        const next = (i + 1) % slices,
          a = j === 1 ? center : previous[i],
          b = ring[i],
          c = ring[next];
        if (side === 1) triangle(a, b, c);
        else triangle(a, c, b);
        if (j > 1) {
          if (side === 1) triangle(a, c, previous[next]);
          else triangle(a, previous[next], c);
        }
      }
      previous = ring;
    }
  }
  const vertices = new Set(
    Array.from(tiles.values()).flatMap((tile) =>
      tile.faces.flatMap((f) => [f.a, f.b, f.c])
    )
  );
  vertices.forEach((p) => {
    p.normal = unit(p.normal);
  });
  return Array.from(tiles.values());
}

function crosses(tile: Tile, origin: Vector, direction: Vector, far: number) {
  let near = 0;
  for (const k of ["x", "y", "z"] as const) {
    const d = direction[k],
      low = tile.low[k] - 0.000001 - origin[k],
      high = tile.high[k] + 0.000001 - origin[k];
    if (Math.abs(d) < 1e-12) {
      if (low > 0 || high < 0) return false;
      continue;
    }
    const a = low / d,
      b = high / d;
    near = Math.max(near, Math.min(a, b));
    far = Math.min(far, Math.max(a, b));
    if (near > far) return false;
  }
  return true;
}
let shell: Tile[] | undefined;
function closest(origin: Vector, direction: Vector): Impact | undefined {
  shell ??= makeShell();
  let nearest = Infinity,
    hit: Impact | undefined;
  for (const tile of shell) {
    if (!crosses(tile, origin, direction, nearest)) continue;
    for (const { a, b, c, normal, u, v } of tile.faces) {
      const denominator = dot(normal, direction);
      if (Math.abs(denominator) < 1e-7) continue;
      const distance =
        (normal.x * (a.x - origin.x) +
          normal.y * (a.y - origin.y) +
          normal.z * (a.z - origin.z)) /
        denominator;
      if (distance < 1e-8 || distance >= nearest) continue;
      const x = origin.x + distance * direction.x,
        y = origin.y + distance * direction.y,
        z = origin.z + distance * direction.z;
      const dx = x - a.x,
        dy = y - a.y,
        dz = z - a.z;
      const s = u.x * dx + u.y * dy + u.z * dz,
        t = v.x * dx + v.y * dy + v.z * dz;
      if (s < -1e-7 || t < -1e-7 || s + t > 1.0000001) continue;
      const w = 1 - s - t;
      let smooth = unit({
        x: w * a.normal.x + s * b.normal.x + t * c.normal.x,
        y: w * a.normal.y + s * b.normal.y + t * c.normal.y,
        z: w * a.normal.z + s * b.normal.z + t * c.normal.z,
      });
      // At silhouettes the smoothed normal must still send the ray back inside the facet.
      if (
        (2 * dot(direction, smooth) * dot(smooth, normal)) / denominator <=
        1.001
      )
        smooth = normal;
      hit = {
        x,
        y,
        z,
        facet: normal,
        normal: smooth,
        band: w * a.band + s * b.band + t * c.band,
      };
      nearest = distance;
    }
  }
  return hit;
}

export function traceResearchMirror(x: number, y: number, spread = 0) {
  const angle = Math.atan2((y - 260) / 0.91, (x - 340) / 1.18);
  const [edgeX, edgeY] = contour("research", angle / tau, 1);
  const inset = Math.min(
    1,
    (0.98 * Math.hypot(edgeX - 340, edgeY - 260)) /
      Math.max(0.001, Math.hypot(x - 340, y - 260))
  );
  const first = closest(
    { x: 340 + (x - 340) * inset, y: 260 + (y - 260) * inset, z: 128 },
    { x: 0, y: 0, z: -1 }
  );
  if (!first) return [];
  const path = [first];
  // Inject through the front skin, then reflect at every nearest surface intersection.
  let direction = unit({
    x: 0.48 - (first.x - 340) * 0.004,
    y: -0.38 - (first.y - 260) * 0.005,
    z: -1,
  });
  if (dot(direction, first.facet) > -0.1) direction = multiply(first.facet, -1);
  const tangent = unit(
    cross(
      first.facet,
      Math.abs(first.facet.z) < 0.8
        ? { x: 0, y: 0, z: 1 }
        : { x: 0, y: 1, z: 0 }
    )
  );
  direction = unit({
    x: direction.x + spread * tangent.x,
    y: direction.y + spread * tangent.y,
    z: direction.z + spread * tangent.z,
  });
  for (let i = 0; i < 7; i++) {
    const hit = closest(path[path.length - 1], direction);
    if (!hit) break;
    path.push(hit);
    direction = subtract(
      direction,
      multiply(hit.normal, 2 * dot(direction, hit.normal))
    );
  }
  return path;
}
