import { motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { ideas } from '../data/portfolio.js';

export default function Ideas() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_0%,rgba(251,191,36,0.12),transparent_28rem)]" />
        <div className="grid-fade absolute inset-0 opacity-30" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeader
            eyebrow="Ideas"
            title="Ideas Lab — Concepts I Want to Build"
            intro="Some ideas are still rough. This page is where I track concepts before they become projects."
            tone="ideas"
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {ideas.map((idea, index) => (
            <motion.article
              key={idea.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.42, delay: index * 0.07, ease: 'easeOut' }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-dashed border-white/18 bg-white/[0.025] p-6 transition hover:border-amber-300/45"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-amber-100">
                  <Lightbulb size={19} aria-hidden="true" />
                </span>
                <Badge tone="ideas">{idea.status}</Badge>
              </div>
              <h2 className="mt-5 text-xl font-semibold text-white">{idea.title}</h2>
              <div className="mt-5 space-y-4 text-sm leading-6 text-ink-400">
                <p>
                  <span className="font-medium text-white">Problem: </span>
                  {idea.problem}
                </p>
                <p>
                  <span className="font-medium text-white">Possible build: </span>
                  {idea.possibleBuild}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
