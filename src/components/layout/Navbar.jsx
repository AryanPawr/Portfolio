import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { navigationItems } from '../../data/portfolio.js';

const navLinkClass = ({ isActive }) =>
  [
    'rounded-full px-3 py-2 text-sm transition',
    isActive
      ? 'bg-white text-ink-950 shadow-sm'
      : 'text-ink-400 hover:bg-white/8 hover:text-white',
  ].join(' ');

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-ink-950/72 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" aria-label="Aryan Pawar home">
          <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-sm font-semibold text-white shadow-soft transition group-hover:border-accent/50">
            AP
          </span>
          <span className="hidden text-sm font-medium text-white sm:block">Aryan Pawar</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navigationItems.map((item) => (
            <NavLink key={item.href} to={item.href} className={navLinkClass} end={item.href === '/'}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/8 bg-ink-950/95 lg:hidden"
          >
            <div className="mx-auto grid max-w-6xl gap-2 px-4 py-4 sm:px-6">
              {navigationItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    [
                      'rounded-xl px-4 py-3 text-sm transition',
                      isActive ? 'bg-white text-ink-950' : 'text-ink-400 hover:bg-white/8 hover:text-white',
                    ].join(' ')
                  }
                  end={item.href === '/'}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
