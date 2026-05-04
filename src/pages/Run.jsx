import WorkPage from './WorkPage.jsx';
import { projectGroups } from '../data/portfolio.js';

export default function Run() {
  return (
    <WorkPage
      eyebrow="Run"
      title="Run — Reliability and Infrastructure"
      intro="Code matters, but systems also need to run, deploy, recover, and stay observable."
      projects={projectGroups.run}
      tone="run"
    />
  );
}
