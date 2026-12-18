import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Box } from "@chakra-ui/react";
import { useEffect } from "react";

interface ScrollProgressProps {
  scrolled: boolean;
  onScrolled: (scrolled: boolean) => void;
}

export const ScrollProgress = ({ scrolled, onScrolled }: ScrollProgressProps) => {
  const reducedMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const eased = useSpring(progress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const scaleX = useTransform(() => {
    const current = progress.get();
    return reducedMotion || current === 0 || current === 1 ? current : eased.get();
  });

  useEffect(() => {
    const root = document.scrollingElement ?? document.documentElement;
    const update = () => {
      const max = root.scrollHeight - root.clientHeight;
      const top = Math.max(0, root.scrollTop);
      onScrolled(top > 0);
      progress.set(max <= 0 || top === 0 ? 0 : max - top <= 1 ? 1 : top / max);
    };

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onScrolled, progress]);

  return (
    <Box
      aria-hidden="true"
      data-scroll-track=""
      position="absolute"
      insetInline={0}
      bottom={0}
      height="3px"
      pointerEvents="none"
      bg="var(--synced-border)"
      visibility={scrolled ? "visible" : "hidden"}
    >
      <motion.div
        data-scroll-progress=""
        className="tiedye-bg"
        style={{ scaleX, height: "100%", transformOrigin: "left" }}
      />
    </Box>
  );
};
