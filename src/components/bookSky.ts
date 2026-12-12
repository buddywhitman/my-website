import { contour } from "./printContours";

// Store stars in page coordinates. The same sky bends across the spine.
let state = 7465;
function random() {
  state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
  return state / 4294967296;
}
const stars = Array.from({length: 790}, (_, i) => ({
  u: random(), v: random(), scatter: (random() + random() + random() - 1.5) * .20,
  field: i % 3 === 0, radius: .48 + random() ** 4 * 1.6,
  color: Math.floor(random() * 5),
}));
const dark = ["#abceff", "#dee6ff", "#ffdc99", "#caa2ff", "#8be2db"];
const light = ["#284b92", "#534494", "#93451c", "#893b81", "#106767"];
export function bookSky(ctx: CanvasRenderingContext2D, phase: number, daytime: boolean, origin?: {x:number; y:number}) {
  const palette = daytime ? light : dark;
  const opacity = ctx.globalAlpha;
  for (const star of stars) {
    const t = (star.u + phase) % 1;
    const band = star.field ? star.v : .52 + .23 * Math.sin(t * 7.2 + .3) + star.scatter;
    const [x, y] = contour("blog", t, band);
    // Each moving star field passes through its own soft aperture.
    const distance = origin ? Math.hypot((x-origin.x-phase*530)/1.5,y-origin.y) : 0;
    if(distance>=112) continue;
    ctx.globalAlpha = (1-distance/112)**2 * opacity * (.55 + .45 * Math.sin(star.v * 90 + phase * 25) ** 2);
    ctx.fillStyle = palette[star.color];
    ctx.beginPath();
    ctx.arc(x, y, star.radius, 0, Math.PI * 2);
    ctx.fill();
    if (star.radius > 1.98) {
      ctx.fillRect(x - 3.6, y - .45, 7.2, .9);
      ctx.fillRect(x - .45, y - 3.6, .9, 7.2);
    }
  }
  ctx.globalAlpha = opacity;
}
