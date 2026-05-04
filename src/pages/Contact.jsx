import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { contactLinks, owner } from '../data/portfolio.js';

export default function Contact() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(79,124,255,0.14),transparent_28rem)]" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeader
            eyebrow="Contact"
            title="Contact"
            intro="If you’re working on software, infrastructure, security, or AI-assisted product ideas, I’m open to internships, projects, and collaboration."
            tone="build"
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 shadow-soft"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">Current base</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">{owner.location}</h2>
            <p className="mt-4 text-sm leading-6 text-ink-400">{owner.education}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {owner.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-400"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-4">
            {contactLinks.map(({ label, value, href, icon: Icon }, index) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-accent/40 hover:bg-white/[0.055]"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-900 text-white">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-ink-500">{label}</span>
                    <span className="block break-words text-base font-medium text-white">{value}</span>
                  </span>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-ink-500 transition group-hover:text-white" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
