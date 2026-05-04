import WorkPage from './WorkPage.jsx';
import { projectGroups } from '../data/portfolio.js';

export default function Secure() {
  return (
    <WorkPage
      eyebrow="Secure"
      title="Secure — Cybersecurity Systems"
      intro="I focus on security tools that detect problems, explain risk, and support better decisions."
      projects={projectGroups.secure}
      tone="secure"
    />
  );
}
