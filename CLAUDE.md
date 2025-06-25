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
  - Currently using @vitejs/plugin-react (Babel-based)

## Key Dependencies

- **React 19.1.0** - Latest React version with new JSX transform
- **React Router v7.6.2** - Installed but not yet implemented
- **TanStack Query v1.0.0** - Installed but not yet implemented
- **Lucide React** - Icon library (configured in components.json)
- **Radix UI** - Headless UI primitives (via shadcn/ui)

## Development Notes

- No testing framework is currently configured
- ESLint is set up with basic React rules but can be expanded for production use (see README.md for type-aware rules)
- The project uses React 19 (latest version) with the new JSX transform
- Yarn 4 (Berry) with Plug'n'Play enabled - dependencies are in `.yarn/cache/`