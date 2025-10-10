# monovitehonoclaude

A TypeScript monorepo showcasing end-to-end type safety with Hono, React, Vite, and TanStack Query.

## Overview

This project demonstrates a fully type-safe full-stack application using:
- **Backend**: Hono with Zod validation and RPC type exports
- **Frontend**: React + Vite with TanStack Query
- **Monorepo**: npm workspaces with scoped packages
- **Type Safety**: Zod schemas → Hono RPC types → Frontend TypeScript

## Features

- ✅ End-to-end type safety from backend to frontend
- ✅ Runtime validation with Zod schemas
- ✅ Hono RPC client with full TypeScript inference
- ✅ TanStack Query for data fetching and mutations
- ✅ React Router for navigation
- ✅ Clean package imports (no relative paths)
- ✅ ESLint with TypeScript support

## Quick Start

### Install Dependencies
```bash
npm install
```

### Run Development Servers

**Backend** (runs on http://localhost:3000):
```bash
npm run dev -w backend
# or
npm run dev -w @monovitehonoclaude/backend
```

**Frontend** (runs on http://localhost:5173):
```bash
npm run dev -w frontend
# or
npm run dev -w @monovitehonoclaude/frontend
```

### Other Commands

```bash
npm run build           # Build all packages
npm run typecheck       # Type check all packages
npm run lint            # Lint all packages
npm run lint:fix        # Auto-fix linting issues
```

## Project Structure

```
/
├── packages/
│   ├── backend/          (@monovitehonoclaude/backend)
│   │   └── src/
│   │       ├── index.ts          # Hono app with exported AppType
│   │       └── schemas/          # Zod validation schemas
│   └── frontend/         (@monovitehonoclaude/frontend)
│       └── src/
│           ├── lib/api.ts        # Hono client with types
│           ├── hooks/            # TanStack Query hooks
│           └── pages/            # React components
├── PROJECT_SPEC.md               # Project specification
├── IMPLEMENTATION_GUIDE.md       # Detailed implementation patterns
└── README.md                     # This file
```

## API Routes

### GET /
Health check endpoint
```typescript
{ message: "Backend API is running" }
```

### GET /hello
Returns a greeting with timestamp
```typescript
{
  message: "Hello World!",
  timestamp: "2025-10-10T..."
}
```

### POST /postdemo
Accepts form input and validates with Zod
```typescript
// Request
{ inputFormPage: "user input" }

// Response
{ ok: true }
```

## Frontend Routes

- `/` - Home page
- `/hello` - Displays message from GET /hello endpoint
- `/form` - Form submission that redirects to /hello on success

## Documentation

- **[PROJECT_SPEC.md](./PROJECT_SPEC.md)** - High-level project specification
- **[IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)** - Critical patterns, common pitfalls, and implementation details

## Technology Stack

### Backend
- **Hono** ^4.6.15 - Fast, lightweight web framework
- **Zod** ^3.23.8 - Schema validation
- **@hono/zod-validator** ^0.4.1 - Hono + Zod integration
- **tsx** ^4.19.2 - TypeScript execution

### Frontend
- **React** ^18.3.1 - UI library
- **Vite** ^6.0.3 - Build tool
- **TanStack Query** ^5.62.8 - Data fetching
- **React Router** ^7.1.1 - Client-side routing

### Development
- **TypeScript** ^5.6.3
- **ESLint** ^9.15.0 with typescript-eslint
- **npm workspaces** - Monorepo management

## Key Learnings

### Hono RPC Type Safety
⚠️ **Critical**: Use method chaining, not `.route()`, to preserve type inference:

```typescript
// ✅ CORRECT
const app = new Hono()
  .use('*', cors())
  .get('/hello', handler)
  .post('/postdemo', validator, handler);

export type AppType = typeof app;

// ❌ WRONG - breaks type inference
const app = new Hono();
app.route('/hello', helloRouter); // Types become unknown!
```

### Package Imports
Frontend imports backend types via scoped package:
```typescript
import type { AppType } from '@monovitehonoclaude/backend';
```

No relative paths like `../../../backend/src/index` ✨

## Development Stats

This project was built in a single session with Claude Code:
- **Token Usage**: ~95,658 tokens (~48% of daily quota)
- **Git Commits**: 6 commits
- **Lines of Code**: ~500+ lines
- **Time**: Full-stack setup with documentation

### What Was Accomplished
- ✅ Complete TypeScript monorepo setup
- ✅ Backend with Hono + Zod validation
- ✅ Frontend with React + Vite + TanStack Query
- ✅ 2 API endpoints with full type safety
- ✅ 3 frontend pages with routing
- ✅ Package refactor with scoped names
- ✅ Comprehensive documentation
- ✅ Git repository with clean commit history

## License

MIT

## Contributing

Contributions are welcome! Please read the [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md) to understand the project patterns and conventions.
