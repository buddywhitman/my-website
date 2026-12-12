import { bookSky } from "./bookSky";
import { HeroSound } from "./HeroSound";
import { capturePrint } from "./printMask";
import { useEffect } from "react";
import { usePrintRipples } from "./usePrintRipples";
import styles from "./HeroPrint.module.css";

const inks = ["#b43e75", "#ae483c", "#287f79", "#5462a1", "#247e9b"];

import { contour, type Motif } from "./printContours";

export default function SectionPrint({ motif }: { motif: Motif }) {
  const ref = usePrintRipples(motif);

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
            const grain = Math.sin(j * 1.7 + i * 8) * 0.55;
            const [cx, cy] = contour(motif, t, band);
            const x = cx + grain + pass * 2.4;
            const y = cy + grain - pass * 2;
            const skip = ((j * 131 + i * 29) % 59 < 3) || (t < 0.04 && (j + i) % 3 === 0);
            if (j === 0 || skip) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
      if (motif === "blog") {
        ctx.globalAlpha = .62;
        bookSky(ctx, 0, document.documentElement.classList.contains("light"));
      }
      capturePrint(canvas, true);
    };

    const observer = new ResizeObserver(print);
    observer.observe(canvas);
    const theme = new MutationObserver(print);
    if (motif === "blog") theme.observe(document.documentElement, {attributes:true, attributeFilter:["class"]});
    return () => { observer.disconnect(); theme.disconnect(); };
  }, [motif]);

  return <><canvas ref={ref} className={styles.print} aria-hidden="true" /><HeroSound kind={motif} /></>;
}
