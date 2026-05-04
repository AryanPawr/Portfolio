import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

export default function SystemLayerSection({ layer, index }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 1.035]);
  const rawY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const scale = useSpring(rawScale, { stiffness: 90, damping: 28, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.35 });
  const Icon = layer.icon;

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`);
  };

  return (
    <motion.section
      ref={sectionRef}
      data-testid="system-layer"
      data-system-layer={layer.heading}
      className="system-layer relative isolate min-h-[76vh] overflow-hidden border-t border-white/8 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
      style={{
        '--layer-accent': layer.accent,
        '--layer-depth': layer.depth,
        background: layer.background,
      }}
    >
      <motion.div
        aria-hidden="true"
        className="system-layer-parallax"
        style={prefersReducedMotion ? undefined : { y }}
      />
      <div className="system-layer-grid" aria-hidden="true" />

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center"
        initial={{ opacity: 0, y: 28, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.34 }}
        transition={{ duration: 0.55, delay: index * 0.025, ease: 'easeOut' }}
        style={prefersReducedMotion ? undefined : { scale }}
      >
        <div>
          <Badge tone={layer.tone}>{layer.kicker}</Badge>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            {layer.heading}
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink-400">{layer.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {layer.actions.map((action) => (
              <Button
                key={action.label}
                to={action.to}
                endIcon={ArrowRight}
                className="w-fit bg-white/[0.055] backdrop-blur-xl hover:border-[color:var(--layer-accent)] hover:bg-white/[0.085]"
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>

        <div
          data-testid="spotlight-card"
          className="spotlight-card glass-layer-panel rounded-[1.75rem] border border-white/12 bg-white/[0.055] p-5 shadow-soft backdrop-blur-2xl sm:p-7"
          onPointerMove={handlePointerMove}
        >
          <div className="flex items-start justify-between gap-4">
            <span className="grid size-12 place-items-center rounded-2xl border border-white/12 bg-white/[0.06] text-white">
              <Icon size={21} aria-hidden="true" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
              depth {layer.depthLabel}
            </span>
          </div>
          <div className="mt-8 grid gap-5">
            {layer.details.map((detail) => (
              <div
                key={detail.title}
                className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0"
              >
                <h2 className="text-base font-semibold text-white">{detail.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink-400">{detail.text}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
