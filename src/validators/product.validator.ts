import { z } from 'zod';

export const createProductSchema = z.object({
  sku: z.string().min(1),
  name: z.string().min(1),
  categoryId: z.string().uuid(),
  quantity: z.number().int().nonnegative().default(0),
  unit: z.string().min(1),
  location: z.string().optional(),
  minStock: z.number().int().nonnegative().default(0),
});
export const updateProductSchema = createProductSchema.partial();
