import { bookSky } from "./bookSky";
import { contour } from "./printContours";

type Point = { x: number; y: number };
export function drawPlateLight(
  ctx: CanvasRenderingContext2D,
  motif: "hardware" | "blog" | "talks" | "open-source" | "contact",
  wave: Point,
  age: number,
  light: boolean
) {
  const { width, height } = ctx.canvas,
    scale = Math.min(width / 680, height / 530);
  const ox = (width - 680 * scale) / 2,
    oy = (height - 530 * scale) / 2;
  const x = (wave.x - ox) / scale,
    y = (wave.y - oy) / scale;
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = Math.min(1, age * 10, (1 - age) * 4);
  ctx.lineCap = "round";
  const ink = (h: number, a = 1) => `hsla(${h},85%,${light ? 32 : 73}%,${a})`;
  if (motif !== "blog") {
    // Trace each engraved latitude, displacing its surface along the travelling crest.
    const origin = Math.atan2(y-250,x-340);
    for (let row=0; row<54; row++) {
      const band=row/53;
      ctx.beginPath();
      let drawing=false;
      for(let k=0;k<=220;k++) {
        const angle=k/220*Math.PI*2;
        const [px,py]=contour(motif,k/220,band);
        const phase=motif === "contact" ? angle*4-band*1.6-age*14 : motif === "talks" ? Math.hypot(px-x,py-y)/42-age*12 :
          motif === "hardware" ? (angle-origin)*8-band*7-age*8 : angle-origin+band*.6-age*5;
        const crest=Math.cos(phase);
        if(crest<.38) { drawing=false; continue; }
        const relief=motif==="talks" ? 10*crest*Math.sin(band*Math.PI)*Math.sin(4*angle+band*5) : 0;
        const sx=px+relief*Math.cos(angle), sy=py+relief*Math.sin(angle);
        if(drawing) ctx.lineTo(sx,sy); else ctx.moveTo(sx,sy);
        drawing=true;
      }
      ctx.strokeStyle=ink((motif==="hardware"?24:motif==="talks"?264:164)+band*136,.76);
      ctx.lineWidth=.85+band; ctx.stroke();
    }
  } else {
    bookSky(ctx, age * .17, light, {x,y});
    // Advance in page coordinates so every star keeps to the engraved folios.
    for (let cluster = 0; cluster < 3; cluster++) {
      const phase = (((cluster * 0.373 + age * 0.42 + x * 0.0002) % 1) + 1) % 1;
      const band = 0.1 + 0.8 * ((cluster * 0.618 + y * 0.001 + 2) % 1);
      let previous: number[] | undefined;
      for (let i = 0; i < 3 + (cluster % 4); i++) {
        const t = phase + 0.013 * i;
        if (t > 1) break;
        const point = contour(
          "blog",
          t,
          Math.min(1, band + 0.033 * Math.sin(cluster + i * 2))
        );
        const [sx, sy] = point;
        if (previous) {
          ctx.strokeStyle = ink(234, 0.5);
          ctx.lineWidth = 0.95;
          ctx.beginPath();
          ctx.moveTo(previous[0], previous[1]);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }
        ctx.fillStyle = ink(i % 3 ? 218 : 36);
        ctx.beginPath();
        ctx.arc(sx, sy, i % 3 ? 1.6 : 3, 0, Math.PI * 2);
        ctx.fill();
        previous = point;
      }
    }
  }
}
