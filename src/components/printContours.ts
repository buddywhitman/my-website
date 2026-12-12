export type Motif =
  "hardware" | "software" | "research" | "open-source" | "blog" | "talks" | "contact";

// All six plates use the same broken ink passes as the original print.
export function contour(motif: Motif, t: number, band: number) {
  const a = t * Math.PI * 2;
  const radius = 32 + band * 173;
  switch (motif) {
    case "contact": {
      // Growth rings wind up the spire and flare into the shell's open lip.
      const turn = t * 4.6 * Math.PI, r = 12 * Math.exp(2.75*t);
      const rib = 1 + .055 * Math.cos(23*turn + band*2);
      const rim = (band-.5)*r*.62;
      return [326 + (r*1.17+rim)*rib*Math.cos(turn-.85),
        249 + (r*.81+rim)*rib*Math.sin(turn-.85) + 39*(band-.5)*t];
    }
    case "hardware": {
      // Nine concentric lotus whorls alternate their axes by half a petal.
      const ring = Math.min(8, Math.floor(band*9)), v = band*9-ring;
      const petals = [8,8,12,12,16,16,24,24,32][ring];
      const petal = (1 + Math.cos(petals*a + ring*Math.PI))/2;
      const r = 9 + ring*21 + v*17 + (10+ring*1.8)*petal**1.8
        + 3*Math.sin(Math.PI*v)*Math.cos(2*petals*a);
      return [340 + r*Math.cos(a), 244 + r*Math.sin(a)];
    }
    case "software": {
      // A braided data path folds back through itself.
      const phase = a + band * 1.35;
      return [
        340 + 190 * Math.sin(2 * phase) + 58 * Math.cos(a + band * 5),
        260 + 135 * Math.sin(3 * phase) + 42 * Math.cos(2 * a - band * 6),
      ];
    }
    case "research": {
      // Two interfering frequencies form an iris.
      const r = radius * (1 + 0.18 * Math.cos(7 * a - 4 * band));
      return [340 + 1.18 * r * Math.cos(a), 260 + 0.91 * r * Math.sin(a)];
    }
    case "open-source": {
      // A tubular lemniscate pitched toward the viewer at the crossover.
      const v = band*Math.PI*2, nx = -158*Math.cos(2*a), ny = 210*Math.cos(a);
      const n = Math.hypot(nx,ny), depth = Math.cos(a);
      return [340 + 210*Math.sin(a) + 30*Math.cos(v)*nx/n,
        245 + 79*Math.sin(2*a) - 31*depth + 30*Math.cos(v)*ny/n + 15*Math.sin(v)];
    }
    case "blog": {
      // A fan of folios opens along a bowed spine.
      const x = 2 * t - 1;
      return [
        340 + x * (165 + 90 * band),
        360 -
          185 * band -
          (50 + 88 * band) * Math.sin(Math.abs(x) * Math.PI * 0.94) +
          30 * x * band,
      ];
    }
    case "talks": {
      // Sound radiates from a common throat.
      const r = 40 + 175 * band + (12 + 18 * band) * Math.sin(5 * a + band * 8);
      return [
        332 + r * Math.cos(a) + 60 * band,
        258 + 0.83 * r * Math.sin(a) + 18 * Math.cos(2 * a),
      ];
    }
  }
}
