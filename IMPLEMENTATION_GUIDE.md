# Implementation Guide

This document contains critical implementation details and lessons learned that go beyond the basic spec in `PROJECT_SPEC.md`. Use this to recreate the project correctly in one shot.

## Package Configuration

### Backend Package (`@monovitehonoclaude/backend`)

**Critical: Package Exports**
```json
{
  "name": "@monovitehonoclaude/backend",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": {
    ".": "./src/index.ts"
  }
}
```
- Must export `AppType` from `src/index.ts` for Hono RPC client typing
- Source files are used directly (not built dist) in monorepo for dev speed

### Frontend Package (`@monovitehonoclaude/frontend`)

**Critical: Backend Dependency**
```json
{
  "name": "@monovitehonoclaude/frontend",
  "dependencies": {
    "@monovitehonoclaude/backend": "*",
    "hono": "^4.6.15"
  }
}
```
- Frontend imports backend package, not relative paths
- Hono client requires `hono` package in frontend too

## Hono RPC Type Safety - Critical Pattern

### ❌ WRONG: Using `.route()` breaks type inference
```typescript
const app = new Hono();
app.use('*', cors());
app.get('/', handler);
app.route('/hello', helloRouter); // Types become unknown!
```

### ✅ CORRECT: Method chaining preserves types
```typescript
const app = new Hono()
  .use('*', cors())          // Note: '*' not '/*'
  .get('/', handler)
  .get('/hello', handler)    // Define routes directly, not via .route()
  .post('/postdemo', validator, handler);

export type AppType = typeof app; // Full type inference works!
```

**Why:** TypeScript loses type information when using separate `Hono()` instances with `.route()`. All routes must be chained on the main app instance.

**Middleware Pattern:** Use `'*'` (not `'/*'`) for global middleware in Hono.

## Zod Validation Pattern

### Request Validation with Hono
```typescript
import { zValidator } from '@hono/zod-validator';
import { mySchema } from './schemas/my.schema';

app.post('/endpoint', zValidator('json', mySchema), (c) => {
  const validated = c.req.valid('json'); // Already validated!
  return c.json({ ok: true });
});
```

### Schema Organization
```typescript
// schemas/example.schema.ts
export const requestSchema = z.object({
  field: z.string().min(1, 'Error message')
});

export const responseSchema = z.object({
  ok: z.literal(true)
});

export type Request = z.infer<typeof requestSchema>;
export type Response = z.infer<typeof responseSchema>;
```

## Frontend Hono Client Pattern

### Client Setup
```typescript
// lib/api.ts
import { hc } from 'hono/client';
import type { AppType } from '@monovitehonoclaude/backend';

export const client = hc<AppType>('http://localhost:3000');
```

### TanStack Query Hook for GET
```typescript
// hooks/useExample.ts
import { useQuery } from '@tanstack/react-query';
import { client } from '../lib/api';

export function useExample() {
  return useQuery({
    queryKey: ['example'],
    queryFn: async () => {
      const res = await client.endpoint.$get();
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
  });
}
```

### TanStack Query Hook for POST
```typescript
// hooks/usePostExample.ts
import { useMutation } from '@tanstack/react-query';
import { client } from '../lib/api';

export function usePostExample() {
  return useMutation({
    mutationFn: async (data: string) => {
      const res = await client.endpoint.$post({
        json: { field: data }
      });
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
  });
}
```

### Form with Navigation on Success
```typescript
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePostExample } from '../hooks/usePostExample';

export default function FormPage() {
  const [value, setValue] = useState('');
  const navigate = useNavigate();
  const mutation = usePostExample();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync(value);
      navigate('/success'); // Redirect on success
    } catch (error) {
      console.error('Failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={mutation.isPending}
      />
      <button type="submit" disabled={mutation.isPending || !value}>
        {mutation.isPending ? 'Submitting...' : 'Submit'}
      </button>
      {mutation.isError && <p>Error: {mutation.error.message}</p>}
    </form>
  );
}
```

## Project Structure Refinements

### Actual Directory Layout
```
/
├── package.json (workspaces: ["packages/*"])
├── eslint.config.js
├── tsconfig.json
├── packages/
│   ├── backend/
│   │   ├── package.json (@monovitehonoclaude/backend)
│   │   ├── tsconfig.json (extends ../../tsconfig.json)
│   │   └── src/
│   │       ├── index.ts (exports AppType)
│   │       ├── routes/ (currently unused - define routes inline)
│   │       └── schemas/
│   │           ├── hello.schema.ts
│   │           └── postdemo.schema.ts
│   └── frontend/
│       ├── package.json (@monovitehonoclaude/frontend)
│       ├── tsconfig.json (extends ../../tsconfig.json)
│       ├── vite.config.ts
│       ├── index.html
│       └── src/
│           ├── main.tsx (QueryClientProvider + BrowserRouter)
│           ├── App.tsx (Routes)
│           ├── lib/
│           │   └── api.ts (Hono client)
│           ├── hooks/
│           │   ├── useHello.ts
│           │   └── usePostDemo.ts
│           └── pages/
│               ├── HelloPage.tsx
│               └── FormPage.tsx
├── PROJECT_SPEC.md
└── IMPLEMENTATION_GUIDE.md (this file)
```

## Implementation Checklist

When recreating this project from spec:

1. **Root Setup**
   - [ ] Create `package.json` with workspaces
   - [ ] Create base `tsconfig.json`
   - [ ] Create `eslint.config.js` with typescript-eslint
   - [ ] Create `.gitignore`

2. **Backend Package**
   - [ ] Create `@monovitehonoclaude/backend` with exports config
   - [ ] Install: `hono`, `@hono/node-server`, `@hono/zod-validator`, `zod`
   - [ ] Install dev: `tsx`, `typescript`, `@types/node`
   - [ ] Create `src/index.ts` with **method chaining** (not .route())
   - [ ] Export `AppType` from index.ts
   - [ ] Create schemas with zod
   - [ ] Use `zValidator('json', schema)` for validation

3. **Frontend Package**
   - [ ] Create `@monovitehonoclaude/frontend`
   - [ ] Add `"@monovitehonoclaude/backend": "*"` to dependencies
   - [ ] Install: `react`, `react-dom`, `react-router-dom`, `@tanstack/react-query`, `hono`
   - [ ] Install dev: `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`
   - [ ] Create `lib/api.ts` importing from `@monovitehonoclaude/backend`
   - [ ] Wrap app in `QueryClientProvider` and `BrowserRouter`
   - [ ] Create hooks using `useQuery` and `useMutation`

4. **Run & Test**
   - [ ] `npm install` (links workspace packages)
   - [ ] Verify no TypeScript errors
   - [ ] Test Hono client autocomplete works
   - [ ] Test backend: `npm run dev -w backend`
   - [ ] Test frontend: `npm run dev -w frontend`

## Common Pitfalls to Avoid

1. **Don't use `app.route()`** - kills type inference
2. **Don't use `'/*'`** for middleware - use `'*'`
3. **Don't forget** to add backend as dependency in frontend
4. **Don't use relative imports** - use `@monovitehonoclaude/backend`
5. **Don't forget** `exports` field in backend package.json
6. **Don't separate** routes into different Hono instances - chain everything
7. **Don't forget** to export `AppType` from backend index.ts

## Success Criteria

- ✅ Frontend autocompletes `client.hello.$get()` and `client.postdemo.$post()`
- ✅ TypeScript infers request/response types from Zod schemas
- ✅ No relative path imports (../../../backend)
- ✅ npm workspaces links packages automatically
- ✅ Both dev servers run concurrently
- ✅ Form submission redirects on success

## Version Info

- Node.js: Compatible with ES modules
- Package manager: npm with workspaces
- TypeScript: 5.6+
- React: 18.3+
- Hono: 4.6+
- TanStack Query: 5.62+

## Last Updated

2025-10-10
