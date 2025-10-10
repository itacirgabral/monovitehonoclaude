import { hc } from 'hono/client';
import type { AppType } from '@monovitehonoclaude/backend';

export const client = hc<AppType>('http://localhost:3000');
