import { z } from 'zod';

export const CreateCategorySchema = z.object({
  name: z.string().trim().min(1).max(50),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Must be a hex color, like #3b82f6'),
});

export type CreateCategory = z.infer<typeof CreateCategorySchema>;
