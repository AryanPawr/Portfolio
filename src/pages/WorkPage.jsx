import { useState } from 'react';
import ProjectCard from '../components/portfolio/ProjectCard.jsx';
import ProjectDetailPanel from '../components/portfolio/ProjectDetailPanel.jsx';
import Badge from '../components/ui/Badge.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';

const toneBackground = {
  build: 'from-sky-300/10 via-transparent to-white/5',
  run: 'from-zinc-300/10 via-transparent to-white/5',
  secure: 'from-indigo-400/12 via-transparent to-black/20',
  ai: 'from-fuchsia-400/12 via-transparent to-accent/8',
};

export default function WorkPage({ eyebrow, title, intro, projects, tone = 'default', note }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/8">
        <div className={`absolute inset-0 bg-gradient-to-br ${toneBackground[tone] ?? 'from-white/8 via-transparent to-transparent'}`} />
        <div className="grid-fade absolute inset-0 opacity-45" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeader eyebrow={eyebrow} title={title} intro={intro} tone={tone} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {note ? (
          <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.035] p-5 text-sm leading-6 text-ink-400">
            <Badge tone={tone}>Note</Badge>
            <p className="mt-3">{note}</p>
          </div>
        ) : null}

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              tone={tone}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </section>

      <ProjectDetailPanel
        project={selectedProject}
        tone={tone}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
