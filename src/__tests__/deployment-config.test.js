import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const readText = (path) => readFileSync(path, 'utf8');
const readJson = (path) => JSON.parse(readText(path));

describe('deployment configuration', () => {
  it('uses simple Vite scripts for local development, build, and preview', () => {
    const packageJson = readJson('package.json');

    expect(packageJson.scripts.dev).toBe('vite');
    expect(packageJson.scripts.build).toBe('vite build');
    expect(packageJson.scripts.preview).toBe('vite preview');
  });

  it('ignores generated deployment artifacts and local secrets', () => {
    const gitignore = readText('.gitignore');

    expect(gitignore).toContain('node_modules');
    expect(gitignore).toContain('dist');
    expect(gitignore).toContain('.env');
    expect(gitignore).toContain('.vercel');
  });

  it('provides Vercel SPA fallback routing for React Router', () => {
    const vercelConfig = readJson('vercel.json');

    expect(vercelConfig.routes).toEqual([
      { handle: 'filesystem' },
      { src: '/.*', dest: '/index.html' },
    ]);

    expect(readText('src/main.jsx')).toContain('BrowserRouter');
  });

  it('documents Vercel dashboard and CLI deployment paths', () => {
    const readme = readText('README.md');

    expect(readme).toContain('Option 1 — Vercel (recommended)');
    expect(readme).toContain('https://vercel.com');
    expect(readme).toContain('Framework preset: `Vite`');
    expect(readme).toContain('Build command: `npm run build`');
    expect(readme).toContain('Output directory: `dist`');
    expect(readme).toContain('Option 2 — CLI deployment');
    expect(readme).toContain('npm install -g vercel');
    expect(readme).toContain('vercel login');
    expect(readme).toContain('https://your-app.vercel.app');
    expect(readme).toContain('Auto redeploy');
  });

  it('includes an environment example with Vite-prefixed variables', () => {
    expect(existsSync('.env.example')).toBe(true);
    expect(readText('.env.example')).toContain('VITE_');
  });

  it('does not bake localhost URLs into app source or npm scripts', () => {
    const sourceAndScripts = [
      readText('src/main.jsx'),
      readText('src/App.jsx'),
      readText('src/data/portfolio.js'),
      JSON.stringify(readJson('package.json').scripts),
    ].join('\n');

    expect(sourceAndScripts).not.toMatch(/localhost|127\.0\.0\.1/);
  });
});
