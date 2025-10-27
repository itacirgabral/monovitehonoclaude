import { z } from 'zod';

export const authValidateRequestSchema = z.object({
  token: z.string().min(1, 'Token is required'),
});

export const authValidateResponseSchema = z.object({
  valid: z.boolean(),
  user: z.object({
    sub: z.string(),
    email: z.string().optional(),
    email_verified: z.boolean().optional(),
    name: z.string().optional(),
    given_name: z.string().optional(),
    family_name: z.string().optional(),
    preferred_username: z.string().optional(),
  }).optional(),
  error: z.string().optional(),
});

export type AuthValidateRequest = z.infer<typeof authValidateRequestSchema>;
export type AuthValidateResponse = z.infer<typeof authValidateResponseSchema>;
