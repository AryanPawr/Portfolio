import { motion } from 'framer-motion';

const nodes = [
  ['build', 'API', 'UI'],
  ['run', 'Docker', 'Health'],
  ['secure', 'Signals', 'Risk'],
  ['learn', 'AI', 'Ideas'],
];

export default function SystemBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="aurora absolute -inset-24 opacity-80" />
      <div className="grid-fade absolute inset-0 opacity-80" />
      <motion.div
        animate={{ opacity: [0.55, 0.85, 0.55], y: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-[14%] hidden w-[760px] -translate-x-1/2 md:block"
      >
        <div className="relative h-64">
          <div className="absolute left-16 right-16 top-1/2 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="absolute bottom-8 left-1/2 top-8 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
          <div className="grid h-full grid-cols-4 items-center gap-4">
            {nodes.map(([label, top, bottom], index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.12, duration: 0.5 }}
                className="relative rounded-2xl border border-white/10 bg-ink-900/55 p-4 shadow-glow backdrop-blur"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-500">
                  {label}
                </span>
                <div className="mt-4 space-y-2">
                  <div className="h-2 w-16 rounded-full bg-white/35" />
                  <div className="h-2 w-24 rounded-full bg-white/15" />
                  <div className="flex items-center gap-2 pt-2">
                    <span className="rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] text-ink-400">
                      {top}
                    </span>
                    <span className="rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] text-ink-400">
                      {bottom}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
