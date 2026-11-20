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

- No testing framework is currently configured
- ESLint is set up with basic React rules but can be expanded for production use (see README.md for type-aware rules)
- Yarn 4, pinned via `yarnPath` (`.yarn/releases/`) so it runs without corepack; `nodeLinker: node-modules` (no Plug'n'Play)
- Yarn's `npmMinimalAgeGate` (1 day) refuses package versions published in the last 24h; when upgrading, pick versions older than that (`npx npm-check-updates -u --cooldown 1`)
- TypeScript: `@typescript/native` is TS 7 and provides `tsc` (used by `yarn build`); `typescript` is aliased to `@typescript/typescript6` because typescript-eslint needs the TS 6 API. Drop the alias once typescript-eslint supports TS 7.1+
- TS 7 hard-errors on options deprecated in TS 6 (e.g. `baseUrl` is gone; `paths` are relative to the tsconfig)