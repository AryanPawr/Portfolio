# Aryan Pawar Portfolio

A polished story-driven portfolio for Aryan Pawar, built with React, Vite, Tailwind CSS, Framer Motion, React Router, and Lucide icons.

## Tech Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- React Router
- Lucide React
- Vitest + Testing Library

## Installation

```bash
npm install
```

## Local Development

```bash
npm run dev
```

Vite will print the local preview URL in your terminal.

## Tests

```bash
npm test
```

## Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

This project is ready for Vercel and includes `vercel.json` SPA fallback routing so React Router routes such as `/build`, `/secure`, and `/contact` keep working after a production refresh.

### Option 1 — Vercel (recommended)

1. Push project to GitHub.
2. Go to https://vercel.com.
3. Import the repository.
4. Use these settings:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
5. Click deploy.

Live URL format: `https://your-app.vercel.app`

Auto redeploy is enabled by default when the Vercel project is connected to GitHub. Every push to the connected production branch creates a new deployment.

### Option 2 — CLI deployment

```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts. For a production deployment from the CLI, run:

```bash
vercel --prod
```

### Environment Variables

Use `.env.example` as the template for local or Vercel environment variables. Browser-exposed values must use the `VITE_` prefix.

### Custom Domain

In Vercel, open the project, go to `Settings` → `Domains`, add your domain, and follow the DNS instructions Vercel provides. After DNS propagation, Vercel will automatically issue HTTPS certificates.

The feedback form is frontend-only for now. The integration point for Formspree or a backend endpoint is noted in `src/components/feedback/FeedbackForm.jsx`.
