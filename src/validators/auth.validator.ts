import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(1),
  password: z.string().min(6),
  role: z.enum(['ADMIN','STAFF','VIEWER']).default('STAFF'),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
