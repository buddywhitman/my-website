import { HeroSound } from "./HeroSound";
import { capturePrint, hitsPrint } from "./printMask";
import { useEffect, useRef } from "react";
import { useArtSound } from "./ArtSound";
import { endpapers, engrave, type Endpaper } from "./endpapers";
type Form = Endpaper | "loop" | "tide" | "ember" | "canopy" | "interference" | "flock" | "chimes";

export function AmbientPrint({ form }: { form: Form }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { play } = useArtSound();
  const sound = useRef(play);
  sound.current = play;
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0,
      until = 0,
      x = 0.5,
      y = 0.5,
      lastFrame = 0;
    const touches: {time:number; x:number}[] = [];
    let accepted = -Infinity;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function paint(now: number) {
      frame = 0;
      if (now < until && now - lastFrame < 32) {
        frame = requestAnimationFrame(paint);
        return;
      }
      lastFrame = now;
      const light = document.documentElement.classList.contains("light");
      const force = reduced.matches
        ? 0
        : Math.max(0, Math.min(1, (until - now) / 1100));
      while(touches.length && now-touches[0].time>1800) touches.shift();
      const t = now * 0.002;
      ctx!.clearRect(0, 0, canvas.width, canvas.height);
      const scale = Math.min(canvas.width / 550, canvas.height / 160);
      ctx!.save();
      ctx!.translate(canvas.width / 2, canvas.height / 2);
      ctx!.scale(scale, scale);
      if (form in endpapers) {
        const phase = touches.reduce((sum, touch) => {
          const age = (now-touch.time)/1800;
          return sum + Math.sin(Math.PI*age)**2;
        },0);
        engrave(ctx!,form as Endpaper,light,reduced.matches ? 0 : phase,x);
      } else for (let i = 0; i < 152; i++) {
        const u = i / 151,
          a = u * Math.PI * 2;
        const beat = reduced.matches ? 0 : touches.reduce((sum,touch) => {
          const age=(now-touch.time)/1800;
          const crest=(Math.abs(u-touch.x)-age*.85)/.14;
          return sum+Math.exp(-crest*crest)*(1-age);
        },0);
        let px = 0,
          py = 0,
          dx = 0,
          dy = 0;
        switch (form) {
          case "interference":
            px=(u-.5)*410; py=24*Math.cos(a*3-t*force);
            dx=5+8*Math.cos(a*6); dy=14*Math.sin(a*4+t*force)*(1+force);
            break;
          case "flock":
            px=(u-.5)*405; py=24*Math.sin(a*2)+12*Math.sin(i*13);
            dx=4+5*Math.sin(i*7)**2; dy=3+8*Math.sin(a*2-t*force);
            break;
          case "chimes":
            px=(u-.5)*325+force*9*Math.sin(t+a); py=13*Math.cos(a);
            dx=3*Math.cos(a+t*force); dy=7+32*Math.cos(a*4)**2+beat*12;
            break;
          case "loop": {
            px = 195 * Math.sin(a) * (1 + 0.2 * Math.sin(a));
            py = 46 * Math.sin(2 * a) - 12 * Math.sin(a);
            const vx = 195 * Math.cos(a) * (1 + 0.4 * Math.sin(a)),
              vy = 92 * Math.cos(2 * a) - 12 * Math.cos(a);
            const n = Math.hypot(vx, vy),
              bar = 3 + 8 * Math.sin(a * 3) ** 2 + beat * 32;
            dx = (-vy / n) * bar;
            dy = (vx / n) * bar;
            break;
          }
          case "tide":
            px = (u - 0.5) * 460;
            py = 13 * Math.sin(a * 1.7) + force * 11 * Math.sin(a * 2 - t);
            dx = 20 * Math.cos(a);
            dy = 6 + 15 * Math.sin(a * 2) ** 2 + beat * 20;
            break;
          case "ember":
            px = (u - 0.5) * 280;
            py = 24 + 9 * Math.cos(a);
            dx = 20 * Math.sin(a * 2) + force * 23 * Math.sin(a * 3 + t);
            dy = -(18 + 48 * Math.sin(Math.PI * u) ** 2 + beat * 22);
            break;
          case "canopy":
            px = (u - 0.5) * 400;
            py = 19 * Math.sin(a * 1.2);
            dx = 15 + 12 * Math.sin(a * 3) + beat * 11;
            dy =
              (i % 2 ? 1 : -1) *
              (7 + 22 * Math.sin(Math.PI * u) ** 2 + beat * 9);
            break;
        }
        ctx!.strokeStyle = `hsla(${form === "ember" ? 12 + u * 39 : form === "canopy" ? 115 + u * 58 : 184 + u * 134 + beat * 25},75%,${light ? 32 : 70}%,.86)`;
        ctx!.lineWidth = form === "loop" ? 1.75 : 1.15;
        ctx!.beginPath();
        ctx!.moveTo(px - dx, py - dy);
        ctx!.quadraticCurveTo(px + dy * 0.29, py - dx * 0.3, px + dx, py + dy);
        ctx!.stroke();
      }
      ctx!.restore();
      if (now < until && !reduced.matches) frame = requestAnimationFrame(paint);
    }
    const repaint = () => {
      cancelAnimationFrame(frame);
      paint(performance.now());
    };
    const resize = new ResizeObserver(() => {
      const r = canvas.getBoundingClientRect();
      const d = Math.min(devicePixelRatio, 2);
      canvas.width = r.width * d;
      canvas.height = r.height * d;
      until = 0; touches.length=0; repaint(); capturePrint(canvas);
    });
    const theme = new MutationObserver(repaint);
    const proximity = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        resize.observe(canvas);
        theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      } else {
        resize.disconnect();
        theme.disconnect();
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { rootMargin: "300px" });
    proximity.observe(canvas);
    const interact = (cx: number, cy: number) => {
      const r = canvas.getBoundingClientRect();
      if (!hitsPrint(canvas,(cx-r.left)/r.width,(cy-r.top)/r.height)) return;
      sound.current(form,(cx-r.left)/r.width,(cy-r.top)/r.height);
      const now=performance.now();
      if(now-accepted<480 || (now-accepted<1800 && Math.hypot((cx-r.left)-x*r.width,(cy-r.top)-y*r.height)<14)) return;
      accepted=now;
      x = Math.max(0, Math.min(1, (cx - r.left) / r.width));
      y = Math.max(0, Math.min(1, (cy - r.top) / r.height));
      touches.push({time:now,x});
      until = now + 1800;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "touch") interact(e.clientX, e.clientY);
    };
    const touch = (e: TouchEvent) => {
      if (e.touches.length === 1)
        interact(e.touches[0].clientX, e.touches[0].clientY);
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("touchstart", touch, { passive: true });
    canvas.addEventListener("touchmove", touch, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      proximity.disconnect();
      theme.disconnect();
      resize.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("touchstart", touch);
      canvas.removeEventListener("touchmove", touch);
    };
  }, [form]);
  return (
    <div id={"art-" + form} className="ambient-print">
      <canvas ref={ref} aria-hidden="true" />
      <HeroSound kind={form} inline />
    </div>
  );
}
