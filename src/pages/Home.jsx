import { motion } from 'framer-motion';
import {
  Bot,
  Code2,
  Github,
  Layers3,
  Lightbulb,
  MessageSquareText,
  MoveDown,
  ServerCog,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useRef } from 'react';
import CursorGlow from '../components/interactions/CursorGlow.jsx';
import HomeScrollProgress from '../components/interactions/HomeScrollProgress.jsx';
import LayerIndicator from '../components/interactions/LayerIndicator.jsx';
import StoryPathLine from '../components/interactions/StoryPathLine.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import SystemBackdrop from '../components/ui/SystemBackdrop.jsx';
import SystemLayerSection from '../components/portfolio/SystemLayerSection.jsx';
import { owner } from '../data/portfolio.js';

const hookLines = [
  'A system is not one surface.',
  'It has layers:',
  'interface, logic, infrastructure,',
  'security, intelligence,',
  'and the people who improve it.',
];

const systemLayers = [
  {
    heading: 'Layer 01 — Interface',
    kicker: 'Frontend / Build',
    tone: 'build',
    icon: Layers3,
    accent: '#79A8FF',
    depth: '0.08',
    depthLabel: '01',
    background:
      'linear-gradient(180deg, rgba(21, 27, 41, 0.92), rgba(11, 11, 15, 0.96))',
    description:
      'The visible layer: clean interfaces, responsive flows, and product surfaces that make complex systems easier to use.',
    actions: [{ label: 'View Build Work', to: '/build' }],
    details: [
      {
        title: 'Product feel',
        text: 'React interfaces, calculators, trackers, and workflows designed around clarity and practical use.',
      },
      {
        title: 'Interaction discipline',
        text: 'Motion and polish support the content instead of turning the portfolio into a spectacle.',
      },
    ],
  },
  {
    heading: 'Layer 02 — Application',
    kicker: 'Logic / Tools',
    tone: 'build',
    icon: Code2,
    accent: '#8DD7C7',
    depth: '0.16',
    depthLabel: '02',
    background:
      'linear-gradient(180deg, rgba(16, 24, 31, 0.96), rgba(10, 11, 15, 0.98))',
    description:
      'The logic layer: calculations, state, APIs, and tool workflows that turn a clean interface into something useful.',
    actions: [{ label: 'Explore Applications', to: '/build' }],
    details: [
      {
        title: 'Practical systems',
        text: 'Investment calculators, e-commerce flows, activity trackers, and desktop booking workflows.',
      },
      {
        title: 'Implementation thinking',
        text: 'I care about data shape, edge cases, feedback states, and the path from prototype to usable tool.',
      },
    ],
  },
  {
    heading: 'Layer 03 — Infrastructure',
    kicker: 'Run / SRE',
    tone: 'run',
    icon: ServerCog,
    accent: '#C4C8D4',
    depth: '0.24',
    depthLabel: '03',
    background:
      'linear-gradient(180deg, rgba(13, 16, 22, 0.98), rgba(7, 8, 12, 0.99))',
    description:
      'The runtime layer: deployment, orchestration, observability, and the habits that help systems survive real conditions.',
    actions: [{ label: 'View Run Work', to: '/run' }],
    details: [
      {
        title: 'Operational shape',
        text: 'Docker Compose, PostgreSQL, Redis, workers, health checks, deployment settings, and CI validation.',
      },
      {
        title: 'Reliability lens',
        text: 'A system has to recover, explain its state, and be understandable when something goes wrong.',
      },
    ],
  },
  {
    heading: 'Layer 04 — Security',
    kicker: 'Cyber',
    tone: 'secure',
    icon: ShieldCheck,
    accent: '#8E9BFF',
    depth: '0.34',
    depthLabel: '04',
    background:
      'linear-gradient(180deg, rgba(10, 12, 21, 0.99), rgba(6, 7, 12, 1))',
    description:
      'The defensive layer: understanding how systems fail, how risk appears, and how findings become useful decisions.',
    actions: [{ label: 'View Security Systems', to: '/secure' }],
    details: [
      {
        title: 'Security tooling',
        text: 'ZTA Guard, PhishGuard, and Nexaryn explore misconfigurations, phishing signals, telemetry, and posture monitoring.',
      },
      {
        title: 'Explainable risk',
        text: 'The goal is not noise. It is evidence, severity, context, and clear next steps.',
      },
    ],
  },
  {
    heading: 'Layer 05 — Intelligence',
    kicker: 'AI Lab',
    tone: 'ai',
    icon: Bot,
    accent: '#D8A4FF',
    depth: '0.43',
    depthLabel: '05',
    background:
      'linear-gradient(180deg, rgba(13, 10, 22, 0.99), rgba(6, 6, 10, 1))',
    description:
      'The acceleration layer: AI-assisted workflows, prototypes, and experiments that move faster while still being reviewed and tested.',
    actions: [{ label: 'Enter AI Lab', to: '/ai-lab' }],
    details: [
      {
        title: 'AI-assisted, not unchecked',
        text: 'Prompt-to-project workflows still need debugging, review, validation, and product judgment.',
      },
      {
        title: 'Fast experiments',
        text: 'Career tooling, daily score systems, content pipelines, and project scaffolding ideas live here.',
      },
    ],
  },
  {
    heading: 'Layer 06 — Future',
    kicker: 'Ideas',
    tone: 'ideas',
    icon: Lightbulb,
    accent: '#F0C96A',
    depth: '0.5',
    depthLabel: '06',
    background:
      'linear-gradient(180deg, rgba(18, 15, 10, 0.98), rgba(6, 6, 9, 1))',
    description:
      'The speculative layer: concepts before they become products, tracked honestly while they are still rough.',
    actions: [{ label: 'View Future Ideas', to: '/ideas' }],
    details: [
      {
        title: 'Concept board',
        text: 'Personal score wallpapers, internship tracking, security agents, and an SRE failure playground.',
      },
      {
        title: 'Evolving scope',
        text: 'Some ideas will ship, some will change shape, and some are useful because they reveal what to learn next.',
      },
    ],
  },
  {
    heading: 'Final Layer — Connection',
    kicker: 'Feedback',
    tone: 'feedback',
    icon: MessageSquareText,
    accent: '#78E0B1',
    depth: '0.58',
    depthLabel: '07',
    background:
      'linear-gradient(180deg, rgba(8, 14, 13, 0.99), rgba(5, 6, 8, 1))',
    description:
      'The human layer: feedback, collaboration, and the conversations that make the portfolio and projects sharper.',
    actions: [
      { label: 'Give Feedback', to: '/feedback' },
      { label: 'Contact', to: '/contact' },
    ],
    details: [
      {
        title: 'Open loop',
        text: 'Feedback helps improve the story, the projects, and the way the work is explained.',
      },
      {
        title: 'Collaboration',
        text: 'I’m open to internships, software projects, security tooling, infrastructure work, and AI-assisted product ideas.',
      },
    ],
  },
];

export default function Home() {
  const storyRef = useRef(null);

  return (
    <div ref={storyRef} className="relative">
      <CursorGlow />
      <HomeScrollProgress />
      <LayerIndicator />
      <StoryPathLine targetRef={storyRef} />
      <div className="ambient-blob ambient-blob-one" aria-hidden="true" />
      <div className="ambient-blob ambient-blob-two" aria-hidden="true" />

      <section
        className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden border-b border-white/8 bg-[linear-gradient(180deg,rgba(20,24,34,0.95),rgba(11,11,15,0.98))]"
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
                Move Through Layers
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="hero"
        className="relative overflow-hidden border-b border-white/8 bg-[linear-gradient(180deg,rgba(15,19,29,0.96),rgba(11,11,15,0.99))]"
        data-system-layer="Layer 01 — Interface"
      >
        <div className="system-layer-grid opacity-70" aria-hidden="true" />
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
              <Button href="#layers" icon={Sparkles} variant="primary">
                Enter The System
              </Button>
              <Button href={owner.links.github} icon={Github}>
                GitHub
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <div id="layers">
        {systemLayers.map((layer, index) => (
          <SystemLayerSection key={layer.heading} layer={layer} index={index} />
        ))}
      </div>
    </div>
  );
}
