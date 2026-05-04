import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const fallbackChapter = 'Chapter 00 / Entry';

export default function ChapterIndicator() {
  const [activeChapter, setActiveChapter] = useState(fallbackChapter);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-home-chapter]'));

    if (sections.length === 0 || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        const nextChapter = visibleEntry?.target.getAttribute('data-home-chapter');
        if (nextChapter) {
          setActiveChapter(nextChapter);
        }
      },
      {
        threshold: [0.2, 0.45, 0.65],
        rootMargin: '-20% 0px -45% 0px',
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-live="polite"
      data-testid="chapter-indicator"
      className="fixed bottom-6 right-6 z-40 hidden rounded-full border border-white/10 bg-ink-950/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400 shadow-soft backdrop-blur-xl lg:block"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeChapter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          {activeChapter}
        </motion.span>
      </AnimatePresence>
    </aside>
  );
}
