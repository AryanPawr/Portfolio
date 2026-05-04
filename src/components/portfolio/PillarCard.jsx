import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const toneClass = {
  build: 'hover:border-sky-300/35 hover:shadow-[0_22px_70px_rgba(125,211,252,0.10)]',
  run: 'hover:border-zinc-200/25 hover:shadow-[0_22px_70px_rgba(212,212,216,0.08)]',
  secure: 'hover:border-indigo-300/35 hover:shadow-[0_22px_70px_rgba(129,140,248,0.12)]',
  ai: 'hover:border-fuchsia-300/35 hover:shadow-[0_22px_70px_rgba(217,70,239,0.10)]',
  ideas: 'hover:border-amber-300/35 hover:shadow-[0_22px_70px_rgba(251,191,36,0.10)]',
  feedback: 'hover:border-emerald-300/35 hover:shadow-[0_22px_70px_rgba(52,211,153,0.10)]',
};

export default function PillarCard({ pillar, index = 0 }) {
  const Icon = pillar.icon;

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    event.currentTarget.style.setProperty('--spotlight-x', `${x}px`);
    event.currentTarget.style.setProperty('--spotlight-y', `${y}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <Link
        to={pillar.route}
        data-testid="spotlight-card"
        data-home-chapter={`Chapter ${pillar.eyebrow} / ${pillar.title}`}
        onPointerMove={handlePointerMove}
        className={[
          'spotlight-card group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6 shadow-soft transition duration-300 hover:scale-[1.01]',
          toneClass[pillar.tone] ?? '',
        ].join(' ')}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
            {pillar.eyebrow} — {pillar.title}
          </span>
          <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
            <Icon size={19} aria-hidden="true" />
          </span>
        </div>
        <p className="mt-8 text-lg leading-8 text-white">{pillar.text}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-ink-400 transition group-hover:text-white">
          {pillar.cta}
          <ArrowRight size={16} aria-hidden="true" className="transition group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}
