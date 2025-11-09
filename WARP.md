# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

**hubble-forever** is a React + TypeScript + Vite application with a Convex backend for real-time data synchronization.

- **Frontend**: React 19 with TypeScript, using Vite for build tooling and HMR
- **Backend**: Convex (serverless functions and database)
- **Build system**: Vite with React plugin (includes React Compiler for optimization)
- **Code quality**: ESLint with TypeScript support, strict type checking enabled

## Common Commands

### Development
- `bun dev` — Start both frontend and backend in parallel (Vite dev server on port 5173 + Convex local dev)
- `bun dev:frontend` — Start Vite dev server only
- `bun dev:backend` — Start Convex local development environment

### Building & Type Checking
- `bun run build` — TypeScript compile and Vite production build
- `bun lint` — Run ESLint across all files

### Preview
- `bun preview` — Preview production build locally

## Architecture

### Directory Structure
- `src/` — React application source code
- `index.html` — Entry point for Vite
- `public/` — Static assets
- `eslint.config.js` — ESLint configuration (flat config format)
- `vite.config.ts` — Vite configuration with React plugin and React Compiler
- `tsconfig.json` — References to `tsconfig.app.json` and `tsconfig.node.json`
- `tsconfig.app.json` — TypeScript config for application code (strict mode, ES2022 target)
- `tsconfig.node.json` — TypeScript config for build scripts (ES2023 target)

### Key Technologies
- **React Compiler**: Enabled in Vite config via `babel-plugin-react-compiler`. Note: This may impact dev and build performance.
- **React 19**: Latest version with new features and optimizations
- **Vite**: Modern build tool with fast HMR and ESNext module resolution
- **Convex**: Backend infrastructure (commands: `bun convex dev`, `bun convex deploy`, etc.)

## Development Practices

### TypeScript Configuration
- **Strict mode enabled** — All strict compiler options active (strict, noUnusedLocals, noUnusedParameters, noFallthroughCasesInSwitch, etc.)
- **Module resolution**: bundler mode with verbatimModuleSyntax
- **JSX**: react-jsx (automatic runtime, no need to import React)

### Code Quality
- ESLint checks both TypeScript and React code
- React Hooks and React Refresh rules enforced
- Run `bun lint` before committing to catch issues early

### Build Pipeline
The build process runs TypeScript compilation first, then Vite build. This ensures type errors are caught before bundling.

## Convex Integration

The project uses Convex for backend services. The `npm-run-all` package runs both `convex dev` and Vite dev server in parallel during development.

**Important**: Ensure Convex CLI is installed and your project is initialized with Convex before running `bun dev:backend`.

## Notes

- React Compiler is experimental and may affect build times. Monitor performance if adding complex component logic.
- TypeScript strict mode enforces strict null checking and type safety—maintain this standard for all new code.
- Prefer ESNext module syntax (import/export) as configured in Vite and TypeScript.
