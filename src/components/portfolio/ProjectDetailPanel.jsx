import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

export default function ProjectDetailPanel({ project, tone = 'default', onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-end bg-black/65 p-3 backdrop-blur-sm sm:place-items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
          onMouseDown={onClose}
        >
          <motion.section
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="w-full max-w-2xl rounded-2xl border border-white/10 bg-ink-900 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:p-7"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} project details`}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">Project detail</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">{project.title}</h2>
              </div>
              <button
                type="button"
                className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 text-ink-400 transition hover:border-white/20 hover:text-white"
                aria-label="Close project details"
                onClick={onClose}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 text-base leading-7 text-ink-400">{project.description}</p>
            <p className="mt-4 text-sm leading-6 text-ink-400">{project.detail}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} tone={tone}>
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.links?.github ? (
                <Button href={project.links.github} icon={ExternalLink} variant="primary">
                  GitHub
                </Button>
              ) : null}
              <Button variant="secondary" onClick={onClose}>
                Close
              </Button>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
