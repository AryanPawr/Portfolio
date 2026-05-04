import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navigationItems, owner } from '../../data/portfolio.js';

const footerLinks = [
  { label: 'GitHub', href: owner.links.github, icon: Github },
  { label: 'LinkedIn', href: owner.links.linkedin, icon: Linkedin },
  { label: 'Email', href: owner.links.email, icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-ink-950">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <Link to="/" className="text-base font-semibold text-white">
            Aryan Pawar
          </Link>
          <p className="mt-3 max-w-xl text-sm leading-6 text-ink-400">{owner.positioning}</p>
          <p className="mt-4 text-sm text-ink-500">{owner.location}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">Explore</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {navigationItems.map((item) => (
                <Link key={item.href} to={item.href} className="text-sm text-ink-400 transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">Contact</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {footerLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-ink-400 transition hover:border-accent/40 hover:text-white"
                  aria-label={label}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
