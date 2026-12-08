# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript portfolio UI application built with Vite. It uses Yarn v4 (Berry) as the package manager.

## Essential Commands

```bash
# Development
yarn dev          # Start Vite dev server with hot module replacement

# Build
yarn build        # Run TypeScript compiler then Vite production build

# Linting
yarn lint         # Run ESLint to check code quality

# Preview
yarn preview      # Preview production build locally
```

## Architecture

The project follows a standard Vite + React template structure:

- **Entry Points**: 
  - `/index.html` → `/src/main.tsx` → `/src/App.tsx`
  - Vite serves index.html which loads the React app

- **Component Organization**:
  - `/src/components/ui/` - shadcn/ui component library (configured via components.json)
  - Components use TypeScript with proper type definitions
  - Supports component variants via class-variance-authority

- **Styling System**:
  - Tailwind CSS v4 with @tailwindcss/vite plugin
  - Utility classes merged using `cn()` helper in `/src/lib/utils.ts`
  - CSS variables enabled for theming

- **TypeScript Configuration**:
  - Uses project references for better build performance
  - `tsconfig.app.json` - Application code configuration
  - `tsconfig.node.json` - Node.js files (Vite config)
  - Path alias: `@/*` maps to `./src/*`

- **Build System**:
  - Vite handles bundling, dev server, and HMR
  - Uses @vitejs/plugin-react

## Key Dependencies

- **React 19** with the new JSX transform
- **React Router 8** - `BrowserRouter` routes in `src/App.tsx`
- **Lucide React 1.x** - Icon library (configured in components.json)
- **Radix UI** - Headless UI primitives (via shadcn/ui)

## Development Notes

- Accessibility is a requirement: `make lint` runs eslint-plugin-jsx-a11y-x (strict); `make test-a11y` runs Playwright + axe (WCAG 2.2 AA) on every route in light/dark and desktop/mobile against the production build. CI (`.github/workflows/ci.yml`) runs both on PRs and before every deploy
- Hosting: GitHub Pages (repo caitlinhalla/ch). `main` requires a PR; every merge runs `.github/workflows/deploy.yml` (CI, build, `404.html` SPA fallback, publish). No AWS: `terraform/` and the Makefile's AWS targets are legacy, kept only for teardown
- Colour: `--primary` (brand teal) is a fill colour; use `text-link` (`--link`) for teal text so it passes contrast. Light by default (ignores the OS setting); `ThemeToggle` in the header adds `.dark` to `<html>` and saves `theme=dark` in localStorage, and an inline script in `index.html` applies it before first paint. The `dark:` variant is class-based
- Shared components: `PageHeader` (h1 + per-page `<title>`), `ExternalLink` (new tab + screen-reader hint), `BulletList`, `YouTubeEmbed` (click-to-load, youtube-nocookie), `LinkedInVideo` (click-to-load embed of a native LinkedIn video post, by activity ID)
- Type: Atkinson Hyperlegible Next for body/UI; Fraunces (SOFT axis) via the `font-display` class for page and section headings only, not card titles
- Each content page leads with one featured item (home + Speaking: .conf26 videos; Writing: Kubernetes Monitoring guide; Projects: OpenTelemetry PR). Home testimonials are verbatim excerpts of public LinkedIn recommendations
- Images: `public/ch.png` is the favicon artwork; the portrait is `public/images/ch.png` (`make portrait` regenerates 1x/2x AVIF/WebP; the source is her 460px GitHub avatar; any replacement should be 416px+). vite-plugin-image-optimizer recompresses images at build
- Content must be real and verifiable: no placeholder talks/projects. Removed New Relic blog posts are linked via the Wayback Machine
- Source of truth for career facts: her two résumés (developer advocacy and software development, Google Docs) plus her LinkedIn. Titles, employers and dates must match them (e.g. the 2017 internship was at Lumen Learning; Zapproved was a full-time Software Developer role; she uses "Software Developer", not "Engineer", for her own titles; NerdGraph was team work: she helped build it and evangelized it internally from 1 to 70+ integrated APIs). The Splunk Community list holds every post by author id 269842, with dates and read times from the community API
- Yarn 4, pinned via `yarnPath` (`.yarn/releases/`) so it runs without corepack; `nodeLinker: node-modules` (no Plug'n'Play)
- Yarn's `npmMinimalAgeGate` (1 day) refuses package versions published in the last 24h; when upgrading, pick versions older than that (`npx npm-check-updates -u --cooldown 1`)
- TypeScript: `@typescript/native` is TS 7 and provides `tsc` (used by `yarn build`); `typescript` is aliased to `@typescript/typescript6` because typescript-eslint needs the TS 6 API. Drop the alias once typescript-eslint supports TS 7.1+
- TS 7 hard-errors on options deprecated in TS 6 (e.g. `baseUrl` is gone; `paths` are relative to the tsconfig)