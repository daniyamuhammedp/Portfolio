import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleY }}
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-full w-px origin-top bg-gradient-to-b from-primary/0 via-primary to-primary/0 lg:block"
    />
  );
}