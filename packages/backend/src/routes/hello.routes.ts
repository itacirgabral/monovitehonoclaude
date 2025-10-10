import { Hono } from 'hono';
import { helloResponseSchema } from '../schemas/hello.schema';

const helloRouter = new Hono();

helloRouter.get('/', (c) => {
  const response = {
    message: 'Hello World!',
    timestamp: new Date().toISOString(),
  };

  // Validate response with Zod
  const validatedResponse = helloResponseSchema.parse(response);

  return c.json(validatedResponse);
});

export default helloRouter;
