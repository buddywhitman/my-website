import { traceResearchMirror } from "./researchMirror";
import { contour } from "./printContours";

type Path = ReturnType<typeof traceResearchMirror>;

function drawRays(
  ctx: CanvasRenderingContext2D,
  path: Path,
  time: number,
  hue: number,
  light: boolean
) {
  const ink = (h: number, l: number, a: number) => `hsla(${h},88%,${l}%,${a})`;
  let distance = 0;
  for (let i = 0; i < path.length; i++) {
    const hit = path[i],
      rear = hit.z < 0;
    const shine = light ? 32 : 76;
    if (i) {
      const from = path[i - 1],
        length = Math.hypot(hit.x - from.x, hit.y - from.y, hit.z - from.z);
      const gradient = ctx.createLinearGradient(
        from.x,
        from.y,
        hit.x + 0.001,
        hit.y
      );
      gradient.addColorStop(0, ink(hue, shine, from.z > 0 ? 0.68 : 0.32));
      gradient.addColorStop(1, ink(hue + 14, shine, rear ? 0.35 : 0.85));
      ctx.strokeStyle = gradient;
      ctx.lineWidth = rear ? 1.25 : 2.1;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(hit.x, hit.y);
      ctx.stroke();
      // A luminous packet travels at constant speed in three dimensions.
      const offset = (((time * 0.18 - distance) % 150) + 150) % 150;
      for (let d = offset; d < length; d += 150) {
        const t = d / length;
        ctx.fillStyle = ink(hue, light ? 40 : 89, 0.95);
        ctx.beginPath();
        ctx.arc(
          from.x + (hit.x - from.x) * t,
          from.y + (hit.y - from.y) * t,
          rear ? 1.8 : 2.5,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      distance += length;
    }
    // Spread the specular glint along the engraved fold tangent at contact.
    const angle =
      Math.atan2((hit.y - 260) / 0.91, (hit.x - 340) / 1.18) / (2 * Math.PI);
    const [x0, y0] = contour("research", angle, hit.band);
    ctx.save();
    ctx.translate(hit.x - x0, hit.y - y0);
    for (let j = -1; j <= 1; j++) {
      ctx.beginPath();
      const span = 0.023 * (1 - 0.15 * Math.abs(j));
      for (let k = 0; k <= 12; k++) {
        const [x, y] = contour(
          "research",
          angle + span * (k / 6 - 1),
          Math.max(0, Math.min(1, hit.band + j * 0.008))
        );
        if (!k) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = ink(
        hue + 15 * j,
        shine,
        (rear ? 0.3 : 0.62) / (1 + Math.abs(j))
      );
      ctx.lineWidth = 1.65;
      ctx.stroke();
    }
    ctx.restore();
    const radius = rear ? 8 : 14;
    const halo = ctx.createRadialGradient(
      hit.x,
      hit.y,
      0,
      hit.x,
      hit.y,
      radius
    );
    halo.addColorStop(0, ink(hue, light ? 37 : 89, 0.94));
    halo.addColorStop(0.26, ink(hue, shine, 0.46));
    halo.addColorStop(1, ink(hue, shine, 0));
    ctx.fillStyle = halo;
    ctx.fillRect(hit.x - radius, hit.y - radius, radius * 2, radius * 2);
  }
}

export function bindResearchLight(
  canvas: HTMLCanvasElement,
  host: HTMLElement,
  reduced: MediaQueryList
) {
  const overlay = document.createElement("canvas");
  overlay.className = canvas.className;
  overlay.style.animation = "none";
  overlay.setAttribute("aria-hidden", "true");
  canvas.after(overlay);
  const ctx = overlay.getContext("2d");
  if (!ctx) {
    overlay.remove();
    return;
  }
  let frame = 0,
    dirty = false,
    active = false,
    released = -Infinity,
    px = 0,
    py = 0,
    lastSound = -Infinity;
  const spectrum = [354, 27, 53, 136, 187, 226, 275];
  let paths: Path[] = [];
  function paint(now: number) {
    frame = 0;
    const opacity = active ? 1 : Math.max(0, 1 - (now - released) / 850);
    ctx!.resetTransform();
    ctx!.clearRect(0, 0, overlay.width, overlay.height);
    if (!opacity || reduced.matches) return;
    const scale = Math.min(overlay.width / 680, overlay.height / 530);
    const ox = (overlay.width - 680 * scale) / 2,
      oy = (overlay.height - 530 * scale) / 2;
    if (dirty) {
      paths = spectrum.map((_, i) =>
        traceResearchMirror(
          (px * overlay.width - ox) / scale,
          (py * overlay.height - oy) / scale,
          (i - 3) * 0.019
        )
      );
      dirty = false;
    }
    ctx!.setTransform(scale, 0, 0, scale, ox, oy);
    ctx!.globalAlpha = opacity;
    ctx!.lineCap = "round";
    const light = document.documentElement.classList.contains("light");
    paths.forEach((path, i) => drawRays(ctx!, path, now, spectrum[i], light));
    frame = requestAnimationFrame(paint);
  }
  function release() {
    if (active) {
      active = false;
      released = performance.now();
    }
  }
  function point(x: number, y: number) {
    const rect = canvas.getBoundingClientRect();
    if (
      !rect.width ||
      !rect.height ||
      x < rect.left ||
      x > rect.right ||
      y < rect.top ||
      y > rect.bottom
    ) {
      release();
      return;
    }
    const nx = (x - rect.left) / rect.width,
      ny = (y - rect.top) / rect.height;
    const scale = Math.min(rect.width / 680, rect.height / 530);
    const localX = (x - rect.left - rect.width / 2) / scale;
    const localY = (y - rect.top - rect.height / 2) / scale + 5;
    const angle = Math.atan2(localY / 0.91, localX / 1.18) / (2 * Math.PI);
    const radius = Math.hypot(localX, localY);
    const at = (band: number) => {
      const [ex, ey] = contour("research", angle, band);
      return Math.hypot(ex - 340, ey - 260);
    };
    if (radius < at(0) || radius > at(1)) {
      release();
      return;
    }

    dirty = true;
    px = nx;
    py = ny;
    active = true;
    const now = performance.now();
    if (now - lastSound >= 120) {
      window.dispatchEvent(
        new CustomEvent("print-sound", {
          detail: { kind: "research", x: px, y: py },
        })
      );
      lastSound = now;
    }
    if (!frame && !reduced.matches) frame = requestAnimationFrame(paint);
  }
  const move = (e: PointerEvent) => {
    if ((e.target as Element)?.closest("[data-art-controls]")) return;
    if (e.pointerType !== "touch") point(e.clientX, e.clientY);
  };
  const touch = (e: TouchEvent) => {
    if ((e.target as Element)?.closest("[data-art-controls]")) return;
    if (e.touches.length === 1)
      point(e.touches[0].clientX, e.touches[0].clientY);
    else release();
  };
  const clear = () => {
    active = false;
    released = -Infinity;
    cancelAnimationFrame(frame);
    frame = 0;
    ctx.resetTransform();
    ctx.clearRect(0, 0, overlay.width, overlay.height);
  };
  const resize = new ResizeObserver(() => {
    overlay.width = canvas.width;
    overlay.height = canvas.height;
    dirty = true;
  });
  resize.observe(canvas, { box: "content-box" });
  // SectionPrint sizes its bitmap on its own resize callback.
  const bitmap = new MutationObserver(() => {
    overlay.width = canvas.width;
    overlay.height = canvas.height;
    dirty = true;
  });
  bitmap.observe(canvas, {
    attributes: true,
    attributeFilter: ["width", "height"],
  });
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", release);
  host.addEventListener("touchstart", touch, { passive: true });
  host.addEventListener("touchmove", touch, { passive: true });
  host.addEventListener("touchend", release);
  host.addEventListener("touchcancel", release);
  reduced.addEventListener("change", clear);
  window.addEventListener("blur", clear);
  return () => {
    clear();
    overlay.remove();
    resize.disconnect();
    bitmap.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", release);
    host.removeEventListener("touchstart", touch);
    host.removeEventListener("touchmove", touch);
    host.removeEventListener("touchend", release);
    host.removeEventListener("touchcancel", release);
    reduced.removeEventListener("change", clear);
    window.removeEventListener("blur", clear);
  };
}
