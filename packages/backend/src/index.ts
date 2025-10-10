import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { zValidator } from '@hono/zod-validator';
import { helloResponseSchema } from './schemas/hello.schema';
import { postDemoRequestSchema, postDemoResponseSchema } from './schemas/postdemo.schema';

const app = new Hono()
  .use('*', cors())
  .get('/', (c) => {
    return c.json({ message: 'Backend API is running' });
  })
  .get('/hello', (c) => {
    const response = {
      message: 'Hello World!',
      timestamp: new Date().toISOString(),
    };

    // Validate response with Zod
    const validatedResponse = helloResponseSchema.parse(response);

    return c.json(validatedResponse);
  })
  .post('/postdemo', zValidator('json', postDemoRequestSchema), (c) => {
    // Request is already validated by zValidator
    const validatedRequest = c.req.valid('json');

    console.log('Received input:', validatedRequest.inputFormPage);

    // Create and validate response
    const response = { ok: true as const };
    const validatedResponse = postDemoResponseSchema.parse(response);

    return c.json(validatedResponse);
  });

const port = 3000;
console.log(`Server is running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port
});

export type AppType = typeof app;
