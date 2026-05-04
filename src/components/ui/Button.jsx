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
  variant = 'secondary',
  className = '',
  ...props
}) {
  const content = (
    <>
      {Icon ? <Icon size={17} aria-hidden="true" /> : null}
      <span>{children}</span>
      {href?.startsWith('http') ? <ArrowUpRight size={15} aria-hidden="true" /> : null}
    </>
  );

  const classes = [
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition duration-200 focus:outline-none focus:ring-2 focus:ring-accent/60 focus:ring-offset-2 focus:ring-offset-ink-950',
    variants[variant] ?? variants.secondary,
    className,
  ].join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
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
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
