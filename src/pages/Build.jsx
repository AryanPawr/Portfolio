import WorkPage from './WorkPage.jsx';
import { projectGroups } from '../data/portfolio.js';

export default function Build() {
  return (
    <WorkPage
      eyebrow="Build"
      title="Build — Software Development"
      intro="I like building tools, interfaces, and applications that solve practical problems."
      projects={projectGroups.build}
      tone="build"
    />
  );
}
