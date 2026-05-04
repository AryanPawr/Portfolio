import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

export default function ProjectCard({ project, index = 0, tone = 'default', onOpen }) {
  const Icon = project.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.42, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-soft transition duration-300 hover:border-accent/35 hover:bg-white/[0.055]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-900 text-white">
          {Icon ? <Icon size={20} aria-hidden="true" /> : null}
        </div>
        {project.links?.github ? (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="grid size-10 place-items-center rounded-xl border border-white/10 text-ink-400 transition hover:border-accent/40 hover:text-white"
            aria-label={`${project.title} GitHub repository`}
          >
            <ExternalLink size={17} aria-hidden="true" />
          </a>
        ) : null}
      </div>

      <h2 className="mt-5 text-xl font-semibold leading-tight text-white">{project.title}</h2>
      <p className="mt-3 flex-1 text-sm leading-6 text-ink-400">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag} tone={tone}>
            {tag}
          </Badge>
        ))}
      </div>

      <Button
        type="button"
        variant="ghost"
        className="mt-5 w-fit px-0 hover:bg-transparent"
        onClick={() => onOpen(project)}
        aria-label={`Open details for ${project.title}`}
      >
        View details
      </Button>
    </motion.article>
  );
}
