import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect } from 'react';

export default function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const smoothX = useSpring(x, { stiffness: 95, damping: 26, mass: 0.35 });
  const smoothY = useSpring(y, { stiffness: 95, damping: 26, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const supportsFinePointer =
      window.matchMedia?.('(pointer: fine) and (min-width: 1024px)').matches ?? false;

    if (!supportsFinePointer) return undefined;

    const handlePointerMove = (event) => {
      x.set(event.clientX - 180);
      y.set(event.clientY - 180);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [prefersReducedMotion, x, y]);

  return (
    <motion.div
      aria-hidden="true"
      data-testid="cursor-glow"
      className="cursor-glow hidden lg:block"
      style={{ x: smoothX, y: smoothY }}
    />
  );
}
