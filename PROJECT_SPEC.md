# Project Specification

## Overview
A TypeScript-based monorepo project with separate frontend and backend packages.

## Tech Stack

### Monorepo Setup
- **Package Manager**: npm workspaces
- **Language**: TypeScript
- **Structure**: Monorepo with multiple packages

### Frontend Package
- **Framework**: React
- **Build Tool**: Vite
- **Routing**: React Router
- **Data Fetching**: TanStack Query (React Query)
- **Language**: TypeScript

### Backend Package
- **Framework**: Hono
- **Runtime**: Node.js
- **Language**: TypeScript
- **Validation**: Zod for request/response validation and schema definitions
- **Type Export**: Hono RPC types exported for frontend consumption

### Code Quality
- **Linter**: ESLint with TypeScript support
- **Formatter**: Prettier (optional, via ESLint integration)
- **Config**: Shared ESLint configuration across all packages

## Project Structure
```
/
├── package.json (root workspace config)
├── eslint.config.js (shared ESLint config)
├── tsconfig.json (base TypeScript config)
├── packages/
│   ├── frontend/
│   │   ├── package.json
│   │   ├── vite.config.ts
│   │   ├── tsconfig.json
│   │   └── src/
│   └── backend/
│       ├── package.json
│       ├── tsconfig.json
│       └── src/
│           ├── index.ts (Hono app with exported types)
│           ├── routes/ (API routes)
│           └── schemas/ (Zod validation schemas)
└── PROJECT_SPEC.md (this file)
```

## Key Features
- Shared TypeScript configuration across packages
- Independent package development with workspace linking
- Hot module replacement in frontend (Vite)
- Fast, lightweight backend API (Hono)
- Type-safe data fetching with TanStack Query
- **End-to-end type safety**: Zod schemas → Hono RPC types → Frontend TypeScript
- Runtime validation with Zod on all API endpoints
- Unified linting with ESLint across the entire monorepo

## Development Commands
- `npm install` - Install all dependencies
- `npm run dev -w frontend` - Start frontend dev server
- `npm run dev -w backend` - Start backend dev server
- `npm run build` - Build all packages
- `npm run typecheck` - Type check all packages
- `npm run lint` - Lint all packages
- `npm run lint:fix` - Auto-fix linting issues

## Notes
This specification serves as a blueprint for project regeneration and onboarding.
Last updated: 2025-10-10
