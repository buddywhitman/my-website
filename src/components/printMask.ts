const masks = new WeakMap<HTMLCanvasElement, ImageData>();

// Sample the resting ink once per print. Animated light cannot enlarge the hit area.
export function capturePrint(canvas: HTMLCanvasElement, alignInk = false) {
  const mask = document.createElement("canvas");
  mask.width = Math.max(1, Math.ceil(canvas.clientWidth / 2));
  mask.height = Math.max(1, Math.ceil(canvas.clientHeight / 2));
  const ctx = mask.getContext("2d");
  if (!ctx || !canvas.width || !canvas.height) return;
  ctx.drawImage(canvas, 0, 0, mask.width, mask.height);
  const image = ctx.getImageData(0, 0, mask.width, mask.height);
  masks.set(canvas, image);
  if (alignInk) {
    // Anchor the caption to the printed contour, including the shallow book and loop.
    for (let end = image.data.length - 1; end >= 3; end -= 4) {
      if (image.data[end] < 16) continue;
      const row = Math.floor((end - 3) / (4 * mask.width)) + 1;
      canvas.parentElement?.style.setProperty("--ink-bottom", (row * canvas.clientHeight / mask.height) + "px");
      break;
    }
  }
}

export function hitsPrint(canvas: HTMLCanvasElement, x: number, y: number) {
  const mask = masks.get(canvas);
  if (!mask || x < 0 || y < 0 || x >= 1 || y >= 1) return false;
  const pixel =
    Math.floor(y * mask.height) * mask.width + Math.floor(x * mask.width);
  return mask.data[4 * pixel + 3] > 1;
}
