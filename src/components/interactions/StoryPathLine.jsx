import { motion, useScroll, useSpring } from 'framer-motion';

export default function StoryPathLine({ targetRef }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 72%', 'end 62%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 30,
    mass: 0.4,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-32 left-[max(1.25rem,calc((100%-72rem)/2+0.25rem))] top-[calc(100vh+7rem)] hidden w-px overflow-hidden bg-white/10 xl:block"
    >
      <motion.span
        data-testid="story-path-line"
        className="block h-full origin-top bg-gradient-to-b from-accent via-violet-300 to-transparent shadow-[0_0_26px_rgba(79,124,255,0.5)]"
        style={{ scaleY }}
      />
    </div>
  );
}
