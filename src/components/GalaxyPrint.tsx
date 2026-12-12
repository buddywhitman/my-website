import { useEffect, useRef } from "react";
import { useArtSound } from "./ArtSound";
import { HeroSound } from "./HeroSound";

export function GalaxyPrint() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { play } = useArtSound();
  const sound = useRef(play);
  sound.current = play;
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;
    function paint() {
      if (!ctx) return;
      const day = document.documentElement.classList.contains("light");
      let seed = 54291;
      function rand() {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      }
      ctx.clearRect(0, 0, 1000, 1000);
      const glow = ctx.createRadialGradient(500,500,0,500,500,290);
      glow.addColorStop(0, day ? "#ba5c30" : "#fff4cb");
      glow.addColorStop(.1, day ? "#a4405788" : "#ffc084c9");
      glow.addColorStop(.45, day ? "#87388033" : "#cf71924a");
      glow.addColorStop(1,"transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0,0,1000,1000);
      const palette = day ? ["#623c94","#115a70","#963d6e","#975225"] : ["#aaa4fc","#79cace","#e89abd","#ffd99e"];
      for (let i=0; i<22800; i++) {
        const radius = 473 * Math.pow(rand(), .73);
        const spread = (rand()+rand()+rand()-1.5) * (.32 + .6 * (1-radius/473));
        const angle = (i%3)*Math.PI*2/3 + radius*.009 + spread + (i%7===0 ? rand()*6.28 : 0);
        const x = 500 + radius*Math.cos(angle), y = 500 + radius*Math.sin(angle);
        const knot = .5 + .5*Math.sin(radius*.091 + i%3*2.3);
        ctx.globalAlpha = (.18 + .68*rand()) * Math.min(1,(475-radius)/46);
        ctx.fillStyle = palette[radius < 95 || i%13===0 ? 3 : knot>.78 ? 2 : i%2];
        const size = .52 + Math.pow(rand(),5)*2.9;
        ctx.beginPath(); ctx.arc(x,y,size,0,Math.PI*2); ctx.fill();
        if (i%79===0) {
          ctx.fillRect(x-4,y-.6,8,1.2);
          ctx.fillRect(x-.6,y-4,1.2,8);
        }
      }
      ctx.globalAlpha=1;
    }
    paint();
    const theme = new MutationObserver(paint);
    theme.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
    let frame = 0, speed = 1, last = 0, lastX = 0, lastY = 0;
    const rotate = (now: number) => {
      speed = 1 + (speed - 1) * Math.exp(-(now - last) / 650);
      last = now;
      canvas.getAnimations()[0]?.updatePlaybackRate(speed);
      frame = speed > 1.02 ? requestAnimationFrame(rotate) : 0;
    };
    let previous = 0;
    const drag = (x: number, y: number) => {
      if (document.elementFromPoint(x,y) !== canvas) return;
      const bounds = canvas.parentElement!.getBoundingClientRect();
      const dx = x - bounds.left - bounds.width/2, dy = y - bounds.top - bounds.height/2;
      const tilt = 23*Math.PI/180;
      const radius = Math.hypot(dx*Math.cos(tilt)-dy*Math.sin(tilt),
        (dx*Math.sin(tilt)+dy*Math.cos(tilt))/.55) / (canvas.clientWidth*.474);
      const now = performance.now();
      speed = Math.min(18, Math.max(speed, 3 + (now-previous < 240 ? 27*Math.hypot(x-lastX,y-lastY)/Math.max(8,now-previous) : 0)));
      previous = now; lastX=x; lastY=y;
      sound.current("galaxy", 1-Math.min(1,radius), .5+dy/bounds.height);
      if (!frame && canvas.getAnimations().length) { last=now; frame=requestAnimationFrame(rotate); }
    };
    const pointer = (e: PointerEvent) => { if(e.pointerType !== "touch") drag(e.clientX,e.clientY); };
    const touch = (e: TouchEvent) => { if(e.touches.length===1) drag(e.touches[0].clientX,e.touches[0].clientY); };
    canvas.addEventListener("pointermove",pointer);
    canvas.addEventListener("touchstart",touch,{passive:true});
    canvas.addEventListener("touchmove",touch,{passive:true});
    return () => {
      theme.disconnect(); cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove",pointer);
      canvas.removeEventListener("touchstart",touch);
      canvas.removeEventListener("touchmove",touch);
    };
  }, []);
  return <div className="galaxy-field">
    <div className="galaxy-disk">
      <canvas ref={ref} width={1000} height={1000} role="img" aria-label="A tilted spiral galaxy with rose and turquoise arms around a golden core" />
    </div>
    <HeroSound kind="galaxy" />
  </div>;
}
