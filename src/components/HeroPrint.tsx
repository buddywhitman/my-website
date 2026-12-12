import { HeroSound } from "./HeroSound";
import { capturePrint } from "./printMask";
import { useEffect } from "react";
import { usePrintRipples } from "./usePrintRipples";
import styles from "./HeroPrint.module.css";

const inks = ["#b43e75", "#ae483c", "#287f79", "#5462a1", "#247e9b"];

export default function HeroPrint() {
  const ref = usePrintRipples();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const print = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(width * ratio);
      canvas.height = Math.ceil(height * ratio);
      const scale = Math.min(width / 680, height / 530);
      ctx.setTransform(scale * ratio, 0, 0, scale * ratio, (width - 680 * scale) * ratio / 2, (height - 530 * scale) * ratio / 2);
      ctx.lineCap = "round";

      // Two offset ink passes over a twisted fan of contour lines.
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < 110; i++) {
          const band = i / 109;
          ctx.beginPath();
          ctx.strokeStyle = inks[Math.floor(i / 7) % inks.length];
          ctx.globalAlpha = (pass ? 0.19 : 0.67) * (0.4 + 0.6 * Math.sin(band * Math.PI));
          ctx.lineWidth = pass ? 0.85 : 0.65 + 0.48 * Math.sin(i * 1.9) ** 2;

          for (let j = 0; j <= 220; j++) {
            const t = j / 220;
            const a = t * (Math.PI * 1.66) + 0.7 * Math.sin(band * 4) - 2.9;
            const r = 49 + band * 174 + 20 * Math.sin(3 * a + band * 7) + 12 * Math.cos(a * 7 - band * 4);
            const grain = Math.sin(j * 1.7 + i * 8) * 0.55;
            const x = 352 + (r * 1.22) * Math.cos(a) + 48 * Math.sin(t * 9 + band * 5) + grain + pass * 2.4;
            const y = 247 + r * 0.75 * Math.sin(a) + 61 * Math.sin(t * 5 - band * 4) + grain - pass * 2;
            const skip = ((j * 131 + i * 29) % 59 < 3) || (t < 0.04 && (j + i) % 3 === 0);
            if (j === 0 || skip) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
      capturePrint(canvas);
    };

    const observer = new ResizeObserver(print);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return <><canvas ref={ref} className={styles.print} aria-hidden="true" /><HeroSound kind="home" /></>;
}
