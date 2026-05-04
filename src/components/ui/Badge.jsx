const toneClass = {
  default: 'border-white/10 bg-white/[0.04] text-ink-400',
  build: 'border-sky-300/20 bg-sky-300/8 text-sky-100',
  run: 'border-zinc-300/15 bg-zinc-300/8 text-zinc-200',
  secure: 'border-indigo-300/20 bg-indigo-400/10 text-indigo-100',
  ai: 'border-fuchsia-300/20 bg-fuchsia-400/10 text-fuchsia-100',
  ideas: 'border-amber-300/20 bg-amber-300/8 text-amber-100',
  feedback: 'border-emerald-300/20 bg-emerald-300/8 text-emerald-100',
};

export default function Badge({ children, tone = 'default', className = '' }) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase leading-none tracking-[0.12em]',
        toneClass[tone] ?? toneClass.default,
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}
