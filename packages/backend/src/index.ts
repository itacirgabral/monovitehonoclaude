import 'dotenv/config';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { zValidator } from '@hono/zod-validator';
import { helloResponseSchema } from './schemas/hello.schema';
import { postDemoRequestSchema, postDemoResponseSchema } from './schemas/postdemo.schema';
import { authValidateRequestSchema, authValidateResponseSchema } from './schemas/auth.schema';
import { validateZitadelToken, formatUserInfo } from './auth';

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
  })
  .post('/api/auth/validate', zValidator('json', authValidateRequestSchema), async (c) => {
    // Request is already validated by zValidator
    const { token } = c.req.valid('json');

    // Validate the Zitadel token
    const result = await validateZitadelToken(token);

    if (!result.valid || !result.payload) {
      // Token validation failed
      const errorResponse = {
        valid: false,
        error: result.error || 'Token validation failed'
      };
      const validatedResponse = authValidateResponseSchema.parse(errorResponse);

      return c.json(validatedResponse, 401);
    }

    // Token is valid - extract user info
    const userInfo = {
      sub: result.payload.sub,
      email: result.payload.email,
      email_verified: result.payload.email_verified,
      name: result.payload.name,
      given_name: result.payload.given_name,
      family_name: result.payload.family_name,
      preferred_username: result.payload.preferred_username,
    };

    // Log user info to console with nice formatting
    console.log('\n' + formatUserInfo(result.payload) + '\n');

    // Create and validate response
    const response = {
      valid: true,
      user: userInfo,
    };
    const validatedResponse = authValidateResponseSchema.parse(response);

    return c.json(validatedResponse);
  });

const port = 3000;
console.log(`Server is running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port
});

export type AppType = typeof app;
