import WorkPage from './WorkPage.jsx';
import { projectGroups } from '../data/portfolio.js';

export default function AILab() {
  return (
    <WorkPage
      eyebrow="AI Lab"
      title="AI Lab — Experiments and Vibe-Coded Builds"
      intro="I use AI tools to move faster, but I focus on understanding, testing, refining, and turning rough ideas into working systems."
      projects={projectGroups.aiLab}
      tone="ai"
      note="AI-assisted does not mean blindly generated. I still review, test, debug, and refine the work."
    />
  );
}
