import { motion } from 'framer-motion';

export default function Timeline({ items }) {
  return (
    <div className="relative mt-12">
      <div className="absolute left-5 top-1 h-[calc(100%-0.25rem)] w-px bg-gradient-to-b from-accent/50 via-white/12 to-transparent" />
      <div className="space-y-6">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.06, duration: 0.36, ease: 'easeOut' }}
              className="relative grid gap-4 pl-16"
            >
              <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-xl border border-white/10 bg-ink-900 text-white shadow-soft">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-400">{item.detail}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
