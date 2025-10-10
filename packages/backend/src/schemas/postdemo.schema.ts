import { z } from 'zod';

export const postDemoRequestSchema = z.object({
  inputFormPage: z.string().min(1, 'Input cannot be empty'),
});

export const postDemoResponseSchema = z.object({
  ok: z.literal(true),
});

export type PostDemoRequest = z.infer<typeof postDemoRequestSchema>;
export type PostDemoResponse = z.infer<typeof postDemoResponseSchema>;
