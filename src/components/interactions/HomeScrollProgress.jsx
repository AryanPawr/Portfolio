import { motion, useScroll, useSpring } from 'framer-motion';

export default function HomeScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.25,
  });

  return (
    <motion.div
      aria-hidden="true"
      data-testid="home-scroll-progress"
      className="fixed left-0 right-0 top-16 z-[60] hidden h-px origin-left bg-gradient-to-r from-accent via-violet-300 to-transparent shadow-[0_0_24px_rgba(79,124,255,0.55)] sm:block"
      style={{ scaleX }}
    />
  );
}
