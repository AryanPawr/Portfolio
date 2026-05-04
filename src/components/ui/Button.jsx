import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const variants = {
  primary:
    'border-white bg-white text-ink-950 hover:bg-white/90 hover:shadow-[0_18px_60px_rgba(255,255,255,0.12)]',
  secondary:
    'border-white/12 bg-white/[0.04] text-white hover:border-accent/50 hover:bg-white/[0.07]',
  ghost: 'border-transparent bg-transparent text-ink-400 hover:bg-white/[0.06] hover:text-white',
};

export default function Button({
  children,
  to,
  href,
  icon: Icon,
  endIcon: EndIcon,
  variant = 'secondary',
  className = '',
  onPointerMove,
  onPointerLeave,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.18 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.18 });

  const handlePointerMove = (event) => {
    onPointerMove?.(event);
    if (prefersReducedMotion) return;

    const supportsFinePointer =
      window.matchMedia?.('(pointer: fine) and (min-width: 768px)').matches ?? false;

    if (!supportsFinePointer) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const strength = 8;

    x.set(((event.clientX - centerX) / rect.width) * strength);
    y.set(((event.clientY - centerY) / rect.height) * strength);
  };

  const handlePointerLeave = (event) => {
    onPointerLeave?.(event);
    x.set(0);
    y.set(0);
  };

  const content = (
    <motion.span
      className="inline-flex items-center justify-center gap-2"
      style={{ x: smoothX, y: smoothY }}
    >
      {Icon ? <Icon size={17} aria-hidden="true" /> : null}
      <span>{children}</span>
      {EndIcon ? (
        <EndIcon
          size={15}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      ) : null}
      {!EndIcon && href?.startsWith('http') ? <ArrowUpRight size={15} aria-hidden="true" /> : null}
    </motion.span>
  );

  const classes = [
    'group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition duration-200 focus:outline-none focus:ring-2 focus:ring-accent/60 focus:ring-offset-2 focus:ring-offset-ink-950',
    variants[variant] ?? variants.secondary,
    className,
  ].join(' ');

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        data-testid="magnetic-button"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...props}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className={classes}
        data-testid="magnetic-button"
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      data-testid="magnetic-button"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {content}
    </button>
  );
}
