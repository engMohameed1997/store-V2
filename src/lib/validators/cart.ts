import { z } from "zod";

export const addToCartSchema = z.object({
  productId: z.string().cuid(),
  variantId: z.string().cuid().nullish().transform(v => v ?? undefined),
  color: z.string().trim().min(1).max(50).nullish().transform(v => v ?? undefined),
  quantity: z.number().int().min(1).max(100),
});

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1).max(100),
});

export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;
