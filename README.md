## Ai Minds — Saudi Business Setup Landing Page

This is a marketing/landing site for Ai Minds' **Saudi business setup and post-setup services**, built with **Next.js 14 (App Router)** and **Material UI (MUI)**.

The repo contains a pixel-perfect implementation of the provided design, with responsive sections such as Hero, Core Services, Benefits, Trust, Post-Setup, CTA, Contact, and Footer.

## Tech stack

- **Framework**: Next.js 14 (App Router, `app/` directory)
- **UI library**: MUI (`@mui/material`, `@emotion/*`)
- **Icons**: `lucide-react` + custom SVG/PNG assets under `public/`
- **Language**: TypeScript
- **Package manager**: Yarn v1

## Getting started

### 1. Prerequisites

- **Node.js**: 18+ (recommended: latest LTS)
- **Yarn**: Classic (v1.x)

### 2. Install dependencies

From the project root:

```bash
yarn install
```

### 3. Run the dev server

```bash
yarn dev
```

- App will be available at `http://localhost:3000`.
- Hot reload is enabled; edits to files in `app/` and `components/` will refresh automatically.

### 4. Type-check, lint, and format

- **TypeScript check** (no emit):

```bash
npx tsc --noEmit
```

- **ESLint**:

```bash
yarn lint
```

- **Prettier formatting** (already configured via `.prettierrc`):

```bash
yarn format
```

### 5. Production build & start

- Create an optimized production build:

```bash
yarn build
```

- Start the production server (after a successful build):

```bash
yarn start
```

By default this also serves on `http://localhost:3000`.

## Project structure

- `app/layout.tsx` – Root layout (HTML shell, MUI theme provider, global styles).
- `app/page.tsx` – Main landing page that composes all section components.
- `app/contact/page.tsx` – Dedicated contact page.
- `components/` – Reusable UI sections and building blocks:
  - `Navbar.tsx`, `Hero.tsx`, `CoreServices.tsx`, `Benefits.tsx`, `Trust.tsx`,
    `PostSetup.tsx`, `CTA.tsx`, `Contact.tsx`, `Footer.tsx`, `LogoBar.tsx`, etc.
  - `ThemeRegistry.tsx` – MUI theme + Emotion cache setup for App Router.
- `public/` – Static assets (icons, images such as `hero-background.png`, office photos, etc.).
- `theme.ts` – Central MUI theme configuration.
- `types.ts` – Shared TypeScript types for component props.
- `next.config.mjs` – Next.js configuration.

## Environment variables

Currently the app does **not** require any external API keys to run. If you add integrations (e.g., form submission API, analytics, or third-party services), create a `.env.local` file in the project root and expose variables through Next.js runtime configuration as needed.

## Deployment

You can deploy this project on any platform that supports Next.js (e.g. Vercel, Netlify, Render, custom Node server):

1. Ensure a successful production build locally: `yarn build`.
2. Configure the platform to run the **build command** `yarn build` and the **start command** `yarn start` (or let your hosting provider handle Next.js automatically, as Vercel does).
3. Set any required environment variables in your hosting dashboard.

This README now reflects the actual project and does not depend on AI Studio–specific tooling or links.
