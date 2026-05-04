import { motion } from 'framer-motion';
import Badge from './Badge.jsx';

export default function SectionHeader({ eyebrow, title, intro, align = 'left', tone = 'default' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      {eyebrow ? <Badge tone={tone}>{eyebrow}</Badge> : null}
      <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl">{title}</h1>
      {intro ? <p className="mt-5 text-base leading-7 text-ink-400 sm:text-lg">{intro}</p> : null}
    </motion.div>
  );
}
