import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../App.jsx';
import { navigationItems, projectGroups } from '../data/portfolio.js';
import { validateFeedback } from '../lib/feedback.js';

const renderRoute = (route) =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );

describe('portfolio routes', () => {
  it.each([
    ['/', /Aryan Pawar/i],
    ['/build', /Build — Software Development/i],
    ['/run', /Run — Reliability and Infrastructure/i],
    ['/secure', /Secure — Cybersecurity Systems/i],
    ['/ai-lab', /AI Lab — Experiments and Vibe-Coded Builds/i],
    ['/ideas', /Ideas Lab — Concepts I Want to Build/i],
    ['/feedback', /Feedback Room/i],
    ['/contact', /Contact/i],
  ])('renders %s', (route, heading) => {
    renderRoute(route);
    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
  });
});

describe('homepage interaction layer', () => {
  it('renders the system layers journey without changing the content model', () => {
    renderRoute('/');

    expect(screen.getByTestId('cursor-glow')).toBeInTheDocument();
    expect(screen.getByTestId('home-scroll-progress')).toBeInTheDocument();
    expect(screen.getByTestId('layer-indicator')).toHaveTextContent('Layer');
    expect(screen.getByTestId('story-path-line')).toBeInTheDocument();
    expect(screen.getAllByTestId('system-layer')).toHaveLength(7);
    expect(screen.getAllByTestId('spotlight-card').length).toBeGreaterThanOrEqual(7);
    expect(screen.getAllByTestId('magnetic-button').length).toBeGreaterThanOrEqual(5);
  });

  it.each([
    'Layer 01 — Interface',
    'Layer 02 — Application',
    'Layer 03 — Infrastructure',
    'Layer 04 — Security',
    'Layer 05 — Intelligence',
    'Layer 06 — Future',
    'Final Layer — Connection',
  ])('shows %s', (heading) => {
    renderRoute('/');
    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
  });
});

describe('portfolio content model', () => {
  it('defines every requested navigation destination', () => {
    expect(navigationItems.map((item) => item.href)).toEqual([
      '/',
      '/build',
      '/run',
      '/secure',
      '/ai-lab',
      '/ideas',
      '/feedback',
      '/contact',
    ]);
  });

  it('keeps project groups populated with honest tags', () => {
    expect(projectGroups.build).toHaveLength(4);
    expect(projectGroups.run).toHaveLength(4);
    expect(projectGroups.secure).toHaveLength(3);
    expect(projectGroups.aiLab).toHaveLength(4);
    expect(projectGroups.secure[0].links.github).toContain('zta-guard');
  });
});

describe('feedback validation', () => {
  it('requires category and message before a frontend-only submission succeeds', () => {
    expect(validateFeedback({ category: '', message: '' })).toEqual({
      category: 'Choose a feedback category.',
      message: 'Share a little context before submitting.',
    });

    expect(
      validateFeedback({
        name: 'Visitor',
        email: '',
        category: 'Portfolio',
        message: 'The page is clear and easy to scan.',
      }),
    ).toEqual({});
  });
});
