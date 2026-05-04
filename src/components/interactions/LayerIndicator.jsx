import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const fallbackLayer = 'Layer 01 — Interface';

export default function LayerIndicator() {
  const [activeLayer, setActiveLayer] = useState(fallbackLayer);

  useEffect(() => {
    const layers = Array.from(document.querySelectorAll('[data-system-layer]'));

    if (layers.length === 0 || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        const nextLayer = visibleEntry?.target.getAttribute('data-system-layer');
        if (nextLayer) {
          setActiveLayer(nextLayer);
        }
      },
      {
        threshold: [0.18, 0.34, 0.58],
        rootMargin: '-24% 0px -45% 0px',
      },
    );

    layers.forEach((layer) => observer.observe(layer));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-live="polite"
      data-testid="layer-indicator"
      className="fixed bottom-6 right-6 z-40 hidden rounded-full border border-white/12 bg-ink-950/62 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400 shadow-soft backdrop-blur-2xl lg:block"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeLayer}
          initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {activeLayer}
        </motion.span>
      </AnimatePresence>
    </aside>
  );
}
