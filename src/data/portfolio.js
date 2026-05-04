import {
  Bot,
  BriefcaseBusiness,
  Code2,
  Github,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Linkedin,
  Mail,
  MessageSquareText,
  Network,
  Rocket,
  ServerCog,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const owner = {
  name: 'Aryan Pawar',
  location: 'Adelaide, Australia',
  education: 'MS in IT Cybersecurity, University of Adelaide',
  focusAreas: [
    'Software Engineering',
    'SRE thinking',
    'Cybersecurity',
    'AI-assisted product building',
  ],
  positioning:
    'I build systems, make them production-ready, and secure them by understanding how they behave in real conditions.',
  links: {
    github: 'https://github.com/AryanPawr',
    linkedin: 'https://www.linkedin.com/in/aryan-pawarit/',
    email: 'mailto:aryanpawar888@gmail.com',
    emailLabel: 'aryanpawar888@gmail.com',
  },
};

export const navigationItems = [
  { label: 'Home', href: '/' },
  { label: 'Build', href: '/build' },
  { label: 'Run', href: '/run' },
  { label: 'Secure', href: '/secure' },
  { label: 'AI Lab', href: '/ai-lab' },
  { label: 'Ideas', href: '/ideas' },
  { label: 'Feedback', href: '/feedback' },
  { label: 'Contact', href: '/contact' },
];

export const storyPillars = [
  {
    eyebrow: '01',
    title: 'Build',
    route: '/build',
    cta: 'View Build Work',
    icon: Code2,
    tone: 'build',
    text: 'It starts with creating systems. Applications, tools, and interfaces that solve real problems.',
  },
  {
    eyebrow: '02',
    title: 'Run',
    route: '/run',
    cta: 'View Systems',
    icon: ServerCog,
    tone: 'run',
    text: 'A system that works locally means nothing if it fails in production. Deployment, reliability, and infrastructure matter.',
  },
  {
    eyebrow: '03',
    title: 'Secure',
    route: '/secure',
    cta: 'View Security',
    icon: ShieldCheck,
    tone: 'secure',
    text: 'To protect a system, you need to understand how it fails. Detection, analysis, and security tools.',
  },
];

export const expansionPillars = [
  {
    eyebrow: '04',
    title: 'Experiment',
    route: '/ai-lab',
    cta: 'Explore AI Lab',
    icon: Bot,
    tone: 'ai',
    text: 'Fast builds, AI-assisted systems, and prototypes where I test ideas quickly.',
  },
  {
    eyebrow: '05',
    title: 'Ideas',
    route: '/ideas',
    cta: 'View Ideas',
    icon: Lightbulb,
    tone: 'ideas',
    text: 'Concepts I’m working towards. Some will ship. Some will evolve.',
  },
  {
    eyebrow: '06',
    title: 'Feedback',
    route: '/feedback',
    cta: 'Give Feedback',
    icon: MessageSquareText,
    tone: 'feedback',
    text: 'This system is always improving. Your input helps refine it.',
  },
];

export const timelineItems = [
  {
    title: 'B.Tech Computer Science and Engineering',
    detail: 'Built the base across programming, systems, and applied engineering.',
    icon: GraduationCap,
  },
  {
    title: 'Software Developer Internship at Digylitics Systems',
    detail: 'Worked on React applications, deployment flow, and backend integration.',
    icon: Code2,
  },
  {
    title: 'Business Analyst Lead at Dream Works Realty',
    detail: 'Connected product thinking, operations, analysis, and stakeholder workflows.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'MS IT Cybersecurity, University of Adelaide',
    detail: 'Current study focus in security, infrastructure, and real-world risk.',
    icon: ShieldCheck,
  },
  {
    title: 'Current focus: building real-world security and system projects',
    detail: 'Shipping tools that blend engineering, reliability, telemetry, and security.',
    icon: Rocket,
  },
];

export const projectGroups = {
  build: [
    {
      title: 'Real Estate ROI / Investment Calculator',
      description:
        'A React-based calculator for comparing real estate investment scenarios, rates, GST, stamp duty, registration, and total values.',
      tags: ['React', 'JavaScript', 'UI', 'Calculations', 'PDF generation'],
      detail:
        'This project is focused on practical decision support: clean input flows, clear calculations, and exportable outputs that make investment scenarios easier to compare.',
      icon: Code2,
    },
    {
      title: 'E-commerce Website',
      description:
        'React e-commerce application built during my internship, with frontend deployment and backend integration.',
      tags: ['React', 'Material UI', 'Firebase', 'Render', 'API integration'],
      detail:
        'The build combined product UI work with hosted services, API communication, and deployment decisions across frontend and backend surfaces.',
      icon: Rocket,
    },
    {
      title: 'Health Challenge Tracker',
      description:
        'Angular single-page application for tracking workouts and user activity.',
      tags: ['Angular', 'Tailwind CSS', 'TypeScript', 'UI State'],
      detail:
        'A focused single-page app for activity tracking, with attention to state, component structure, and responsive interface behavior.',
      icon: HeartHandshake,
    },
    {
      title: 'Bus Reservation System',
      description:
        'Java Swing-based booking system with booking panel, receipts, and UI workflow.',
      tags: ['Java', 'Swing', 'OOP', 'Desktop App'],
      detail:
        'A desktop application that practices object-oriented structure, user workflow design, receipt generation, and classic Java UI patterns.',
      icon: BriefcaseBusiness,
    },
  ],
  run: [
    {
      title: 'Nexaryn Local Infrastructure',
      description:
        'Docker Compose environment running frontend, backend, PostgreSQL, Redis, and worker services with health checks and local orchestration.',
      tags: ['Docker', 'Docker Compose', 'FastAPI', 'PostgreSQL', 'Redis', 'Next.js'],
      detail:
        'A local-first environment that treats infrastructure as part of the product, including health checks, service boundaries, and repeatable orchestration.',
      icon: Network,
    },
    {
      title: 'CI/CD Workflows',
      description:
        'GitHub Actions workflows for tests, compile checks, and project validation across cybersecurity tools.',
      tags: ['GitHub Actions', 'CI', 'Testing', 'Automation'],
      detail:
        'These workflows support confidence before deployment by running checks automatically and making regressions easier to catch early.',
      icon: Github,
    },
    {
      title: 'Render / Vercel Deployments',
      description:
        'Frontend and backend deployment workflows using Vercel and Render for portfolio and security projects.',
      tags: ['Vercel', 'Render', 'Deployment', 'Environment Variables'],
      detail:
        'Deployment work includes hosted frontend and backend services, environment configuration, and practical release flow decisions.',
      icon: Rocket,
    },
    {
      title: 'Monitoring Mindset',
      description:
        'Project designs that include posture scoring, structured events, logs, and operational visibility.',
      tags: ['Monitoring', 'Logs', 'Health Checks', 'Posture Score'],
      detail:
        'The goal is to design systems that explain themselves: what changed, what failed, what matters, and what should happen next.',
      icon: ServerCog,
    },
  ],
  secure: [
    {
      title: 'ZTA Guard',
      description:
        'Python CLI tool that audits Dockerfiles, Docker Compose files, Kubernetes manifests, and HTTP security headers. It identifies misconfigurations, assigns severity, calculates exposure-aware scores, and exports JSON, SARIF, and Markdown reports.',
      tags: ['Python', 'CLI', 'Docker', 'Kubernetes', 'HTTP Security', 'Zero Trust', 'SARIF'],
      links: {
        github: 'https://github.com/AryanPawr/zta-guard',
      },
      detail:
        'ZTA Guard is built around explainable findings: severity, evidence, context, and export formats that can fit into developer and security workflows.',
      icon: ShieldCheck,
    },
    {
      title: 'PhishGuard',
      description:
        'Phishing detection platform combining a browser extension, FastAPI backend, ML and heuristic scoring, brand impersonation checks, and an admin analytics dashboard.',
      tags: ['FastAPI', 'React', 'Browser Extension', 'Phishing', 'ML', 'Security Analytics'],
      links: {
        github: 'https://github.com/AryanPawr/Phishguard',
      },
      detail:
        'PhishGuard explores phishing risk from multiple angles: browser context, backend scoring, impersonation checks, and admin visibility.',
      icon: ShieldCheck,
    },
    {
      title: 'Nexaryn',
      description:
        'Local-first cybersecurity monitoring platform with Python agent, FastAPI backend, PostgreSQL, Redis, and Next.js frontend. It collects telemetry, ingests security events, tracks findings, and supports Zero Trust posture monitoring.',
      tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Python Agent', 'Monitoring'],
      links: {
        github: 'https://github.com/AryanPawr/nexaryn',
      },
      detail:
        'Nexaryn brings together telemetry, findings, event ingestion, and posture monitoring into a local-first security platform architecture.',
      icon: Network,
    },
  ],
  aiLab: [
    {
      title: 'AI Job Application Copilot',
      description:
        'Concept and workflow for using AI to tailor applications, resumes, and recruiter outreach while keeping the final review human.',
      tags: ['AI Workflow', 'Career Tools', 'Automation'],
      detail:
        'The emphasis is on acceleration with responsibility: AI helps draft and organize, while the final judgment stays human.',
      icon: Bot,
    },
    {
      title: 'LifeDots-Style Daily Score System',
      description:
        'Concept for a daily checklist that generates a score and visual heatmap, with future wallpaper support across iOS, Android, and desktop.',
      tags: ['Productivity', 'AI-assisted Build', 'Heatmap', 'Personal Dashboard'],
      detail:
        'A personal systems idea for turning small daily signals into a simple visual rhythm that is hard to ignore.',
      icon: Sparkles,
    },
    {
      title: 'Faceless YouTube Automation Setup',
      description:
        'Experiment around AI-assisted content workflows, including scripts, thumbnails, SEO metadata, and content repurposing.',
      tags: ['AI Agents', 'Automation', 'Content Systems'],
      detail:
        'This experiment treats content creation as a repeatable pipeline: ideation, script, packaging, metadata, and repurposing.',
      icon: Rocket,
    },
    {
      title: 'Prompt-to-Project Workflows',
      description:
        'Using Claude, Codex, and other AI tools to plan, implement, test, and document projects faster.',
      tags: ['Claude', 'Codex', 'Prompt Engineering', 'Prototyping'],
      detail:
        'The workflow is not about blind generation. It is about faster planning, sharper iteration, testable outputs, and clearer documentation.',
      icon: Code2,
    },
  ],
};

export const ideas = [
  {
    title: 'Personal Score Wallpaper System',
    problem: 'Daily habits are easy to forget and hard to visualise.',
    possibleBuild:
      'A checklist app that calculates a daily score and updates a yearly heatmap wallpaper.',
    status: 'Concept',
  },
  {
    title: 'Internship Application Tracker',
    problem: 'Applications, referrals, recruiter messages, and follow-ups get scattered.',
    possibleBuild:
      'A dashboard that tracks applications, deadlines, contacts, and next actions.',
    status: 'Planning',
  },
  {
    title: 'AI Security Agent',
    problem: 'Security projects often produce findings but not guided next steps.',
    possibleBuild:
      'An agent that reviews security scan results and suggests prioritized remediation plans.',
    status: 'Concept',
  },
  {
    title: 'SRE Monitoring Playground',
    problem:
      'Reliability concepts are easier to understand when failures can be simulated.',
    possibleBuild:
      'A local lab with services, health checks, logs, alerts, and failure scenarios.',
    status: 'Concept',
  },
];

export const contactLinks = [
  {
    label: 'GitHub',
    value: 'github.com/AryanPawr',
    href: owner.links.github,
    icon: Github,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/aryan-pawarit',
    href: owner.links.linkedin,
    icon: Linkedin,
  },
  {
    label: 'Email',
    value: owner.links.emailLabel,
    href: owner.links.email,
    icon: Mail,
  },
];
