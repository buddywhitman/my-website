import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Box } from "@chakra-ui/react";

const MotionBox = motion(Box) as any;

export const ScrollProgress = () => {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionBox
      aria-hidden="true"
      data-scroll-progress=""
      className="tiedye-bg"
      style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
      position="absolute"
      bottom="-1px"
      left={0}
      right={0}
      height="3px"
      pointerEvents="none"
      transformOrigin="0%"
    />
  );
};
