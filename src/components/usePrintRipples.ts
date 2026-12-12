import { hitsPrint } from "./printMask";
import { bindResearchLight } from "./researchLight";
import { drawPlateLight } from "./plateLight";
import { useEffect, useRef } from "react";

type Wave = { x: number; y: number; born: number; hue: number };

export type PrintMotif = "home" | "hardware" | "software" | "research" | "open-source" | "blog" | "talks" | "contact";

function illuminate(ctx: CanvasRenderingContext2D, motif: PrintMotif, wave: Wave, age: number, size: number) {
  ctx.save();
  const light = document.documentElement.classList.contains("light");
  if (motif === "contact" || motif === "hardware" || motif === "blog" || motif === "talks" || motif === "open-source") {
    drawPlateLight(ctx, motif, wave, age, light);
    ctx.restore();
    return;
  }
  ctx.translate(wave.x, wave.y);
  ctx.scale(size, size);
  ctx.globalAlpha = Math.min(1, age * 12) * Math.min(1, (1 - age) * 3);
  const tint = (h: number, alpha: number) => `hsla(${h},95%,${light ? 31 : 68}%,${alpha})`;
  const tau = Math.PI * 2;
  if (motif === "home") {
    const r = .05 + age * 1.35;
    const wash = ctx.createRadialGradient(0,0,0,0,0,r);
    for (const [stop, shift, strength] of spectrum)
      wash.addColorStop(stop,tint(185 + shift * .45 + wave.hue * .08,strength));
    ctx.fillStyle = wash;
    ctx.beginPath(); ctx.arc(0,0,r,0,tau); ctx.fill();
  } else if (motif === "software") {
    // Aurora curtains fold and drift sideways through the braid.
    for (let i=0;i<14;i++) {
      ctx.beginPath();
      for (let j=0;j<=44;j++) {
        const x=j/44-.5, y=.12*Math.sin(9*x+age*5+i*.1)+.05*Math.sin(17*x-age*3)+i*.009-.08;
        if (j===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.strokeStyle=tint(147+i*7,.82); ctx.lineWidth=.012; ctx.stroke();
    }
  } else {
    // Three streams split from the junction and wind back into a shared orbit.
    ctx.rotate(age*.8);
    for(let i=0;i<3;i++){
      ctx.rotate(tau/3);
      ctx.strokeStyle=tint(166+57*i,.94);ctx.lineWidth=.035;
      ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(.14,-.12,.41,.12,.28+age*.16,.27);
      ctx.bezierCurveTo(.15,.46,-.06,.2,0,0);ctx.stroke();
    }
  }
  ctx.restore();
}

export function usePrintRipples(motif: PrintMotif = "home") {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (motif === "research") return bindResearchLight(canvas, host, reduced);
    const plate = document.createElement("canvas");
    const waves: Wave[] = [];
    let frame = 0;
    let phase = 0;
    let lastX = -Infinity;
    let lastY = -Infinity;
    let lastTime = -Infinity;
    const lifetime = motif === "home" ? 4400 : motif === "blog" ? 4000 : 3100;
    let lastPaint = -Infinity;

    function draw(now: number) {
      frame = 0;
      if (waves.length && now - lastPaint < 30) { frame = requestAnimationFrame(draw); return; }
      lastPaint = now;
      while (waves.length && now - waves[0].born >= lifetime) waves.shift();
      ctx!.save();
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.globalAlpha = 1;
      ctx!.clearRect(0, 0, plate.width, plate.height);
      ctx!.drawImage(plate, 0, 0);
      // Tint only the deposited ink. The paper between contours stays clear.
      ctx!.globalCompositeOperation = "source-atop";
      for (const wave of waves) {
        const age = (now - wave.born) / lifetime;
        illuminate(ctx!, motif, wave, age, Math.min(plate.width, plate.height));
      }
      ctx!.restore();
      if (waves.length) frame = requestAnimationFrame(draw);
    }

    function emit(clientX: number, clientY: number) {

      const rect = canvas!.getBoundingClientRect();
      const x = clientX - rect.left, y = clientY - rect.top;
      const now = performance.now();
      if (!hitsPrint(canvas!, x/rect.width,y/rect.height)) return;
      window.dispatchEvent(new CustomEvent("print-sound", { detail: { kind: motif, x:x/rect.width, y:y/rect.height } }));
      if (x < 0 || y < 0 || x > rect.width || y > rect.height || now - lastTime < (motif === "blog" || motif === "home" ? 560 : 760)) return;
      if (Math.hypot(x - lastX, y - lastY) < 18) return;
      lastX = x; lastY = y; lastTime = now;
      if (reduced.matches) return;
      if (!waves.length) {
        plate.width = canvas!.width;
        plate.height = canvas!.height;
        plate.getContext("2d")!.drawImage(canvas!, 0, 0);
      }
      phase = (phase + 31) % 360;
      waves.push({ x: x * plate.width / rect.width, y: y * plate.height / rect.height, born: now, hue: 295 + phase });

      if (!frame) frame = requestAnimationFrame(draw);
    }

    // A resize repaints the source plate through the print's own observer.
    const resized = new ResizeObserver(() => {
      waves.length = 0;
      cancelAnimationFrame(frame);
      frame = 0;
    });
    resized.observe(canvas);
    const stop = () => {
      if (!waves.length) return;
      waves.length = 0;
      cancelAnimationFrame(frame);
      draw(performance.now());
    };
    const move = (event: PointerEvent) => {
      if ((event.target as Element)?.closest("[data-art-controls]")) return;
      if (event.pointerType !== "touch") emit(event.clientX, event.clientY);
    };
    const resetOrigin = () => { lastX = -Infinity; lastY = -Infinity; };
    host.addEventListener("pointerleave", resetOrigin);
    host.addEventListener("touchend", resetOrigin);
    const touch = (event: TouchEvent) => {
      if ((event.target as Element)?.closest("[data-art-controls]")) return;
      if (event.touches.length === 1) emit(event.touches[0].clientX,event.touches[0].clientY);
    };
    host.addEventListener("touchstart", touch, { passive: true });
    host.addEventListener("touchmove", touch, { passive: true });
    reduced.addEventListener("change", stop);
    host.addEventListener("pointermove", move, { passive: true });
    return () => {
      host.removeEventListener("touchstart", touch);
      host.removeEventListener("touchmove", touch);
      host.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", stop);
      host.removeEventListener("pointerleave",resetOrigin);
      host.removeEventListener("touchend",resetOrigin);
      resized.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [motif]);
  return ref;
}

const spectrum = [
  [0, 0, .12], [.25, 25, .42], [.46, 80, .05],
  [.62, 120, .84], [.76, 176, .16], [.87, 225, .96], [1, 245, 0],
] as const;
