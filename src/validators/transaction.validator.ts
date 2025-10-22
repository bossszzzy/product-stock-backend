import { z } from 'zod';

export const txBaseSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().positive(),
  note: z.string().optional(),
  transactionDate: z.coerce.date().default(() => new Date()),
});

export const receiveSchema  = txBaseSchema;
export const withdrawSchema = txBaseSchema;
export const issueSchema    = txBaseSchema;
export const returnSchema   = txBaseSchema;
