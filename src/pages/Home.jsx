import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MoveDown, Rocket } from 'lucide-react';
import { useRef } from 'react';
import ChapterIndicator from '../components/interactions/ChapterIndicator.jsx';
import CursorGlow from '../components/interactions/CursorGlow.jsx';
import HomeScrollProgress from '../components/interactions/HomeScrollProgress.jsx';
import StoryPathLine from '../components/interactions/StoryPathLine.jsx';
import PillarCard from '../components/portfolio/PillarCard.jsx';
import Timeline from '../components/portfolio/Timeline.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import SystemBackdrop from '../components/ui/SystemBackdrop.jsx';
import {
  expansionPillars,
  owner,
  storyPillars,
  timelineItems,
} from '../data/portfolio.js';

const hookLines = [
  'Every system has three sides:',
  'how it’s built,',
  'how it runs,',
  'and how it breaks.',
  'I work across all three.',
];

export default function Home() {
  const storyRef = useRef(null);

  return (
    <div ref={storyRef} className="relative">
      <CursorGlow />
      <HomeScrollProgress />
      <ChapterIndicator />
      <StoryPathLine targetRef={storyRef} />
      <div className="ambient-blob ambient-blob-one" aria-hidden="true" />
      <div className="ambient-blob ambient-blob-two" aria-hidden="true" />

      <section
        className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden border-b border-white/8"
        data-home-chapter="Chapter 00 / Entry"
      >
        <SystemBackdrop />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="space-y-3">
              {hookLines.map((line, index) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.16, duration: 0.58, ease: 'easeOut' }}
                  className={[
                    'text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl',
                    index === hookLines.length - 1 ? 'text-white' : 'text-white/82',
                  ].join(' ')}
                >
                  {line}
                </motion.p>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.45, ease: 'easeOut' }}
              className="mt-10"
            >
              <Button href="#hero" icon={MoveDown} variant="primary">
                Explore
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="hero"
        className="relative overflow-hidden border-b border-white/8"
        data-home-chapter="Chapter 01 / Build"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(79,124,255,0.18),transparent_30rem)]" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="mx-auto max-w-4xl text-center"
          >
            <Badge tone="build">Adelaide, Australia</Badge>
            <h1 className="mt-6 text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
              Aryan Pawar
            </h1>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-white/92 sm:text-5xl">
              I build, run, and secure real-world systems.
            </h2>
            <p className="mt-5 font-mono text-sm uppercase tracking-[0.16em] text-ink-400">
              Software Engineering | SRE Thinking | Cybersecurity | AI Experiments
            </p>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-ink-400">{owner.positioning}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="#pillars" icon={Rocket} variant="primary">
                Explore Work
              </Button>
              <Button href={owner.links.github} icon={Github}>
                GitHub
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="pillars"
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <SectionHeader
          eyebrow="Core pillars"
          title="Systems thinking across the full lifecycle."
          intro="The portfolio is organized around ownership: creating useful software, making it reliable, and understanding how it can fail."
          tone="build"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {storyPillars.map((pillar, index) => (
            <PillarCard key={pillar.title} pillar={pillar} index={index} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/8 bg-white/[0.02]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeader
            eyebrow="Expansion layer"
            title="Experiments, concepts, and continuous feedback."
            intro="The work also includes fast AI-assisted prototypes, future product ideas, and a feedback loop for improving the portfolio itself."
            tone="ai"
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {expansionPillars.map((pillar, index) => (
              <PillarCard key={pillar.title} pillar={pillar} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        data-home-chapter="Chapter 04 / Timeline"
      >
        <SectionHeader
          eyebrow="Timeline"
          title="From engineering to systems to security."
          intro="A compact path through Aryan’s education, work, and current focus."
          tone="secure"
        />
        <Timeline items={timelineItems} />
      </section>

      <section className="border-t border-white/8" data-home-chapter="Chapter 05 / Contact">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.035] to-accent/10 p-7 shadow-glow sm:p-10">
            <p className="max-w-3xl text-2xl font-semibold leading-snug text-white sm:text-4xl">
              If you're building systems that need to work reliably and securely, I’m interested in working on them.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={owner.links.github} icon={Github} variant="primary">
                GitHub
              </Button>
              <Button href={owner.links.linkedin} icon={Linkedin}>
                LinkedIn
              </Button>
              <Button to="/contact" icon={Mail}>
                Contact
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
