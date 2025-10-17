import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(3).max(50),
  description: z.string().min(3).max(100),
});

export const editProductSchema = z.object({
  name: z.string().min(3).max(50),
  description: z.string().min(3).max(100),
});

export const productIdParamSchema = z.object({
  id: z.uuidv4(),
});

export const paginationProductSchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .refine((val) => val > 0, "Page must be greater than 0"),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .refine((val) => val > 0 && val <= 100, "Limit must be between 1 and 100"),
});

export type createProductSchemaType = z.infer<typeof createProductSchema>;
export type editProductSchemaType = z.infer<typeof editProductSchema>;
export type productIdParamSchemaType = z.infer<typeof productIdParamSchema>;
export type paginationProductSchemaType = z.infer<
  typeof paginationProductSchema
>;
