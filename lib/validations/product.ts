import { z } from "zod";

export const createProductSchema = z.object({
  title: z
    .string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(200, "Le titre ne peut pas dépasser 200 caractères")
    .trim(),
  description: z
    .string()
    .max(5000, "La description est trop longue")
    .optional(),
  price: z
    .number()
    .positive("Le prix doit être positif")
    .max(1000000000, "Prix invalide"),
  comparePrice: z.number().positive().optional(),
  currency: z.enum(["XOF", "EUR", "USD"]).optional(),
  vendorId: z.string().uuid("ID vendeur invalide"),
  shopId: z.string().uuid("ID boutique invalide").optional(),
  categoryId: z.string().uuid("ID catégorie invalide"),
  images: z.array(z.string().url("URL d'image invalide")).max(10).optional(),
  tags: z.array(z.string().max(50)).max(20).optional(),
  totalStock: z
    .number()
    .int("Le stock doit être un nombre entier")
    .min(0, "Le stock ne peut pas être négatif")
    .max(1000000, "Stock invalide"),
});

export const updateProductSchema = createProductSchema.partial();

export const productFiltersSchema = z.object({
  categorySlug: z.string().optional(),
  minPrice: z.number().positive().optional(),
  maxPrice: z.number().positive().optional(),
  rating: z.number().min(0).max(5).optional(),
  inStock: z.boolean().optional(),
  vendorId: z.string().uuid().optional(),
  sort: z
    .enum(["relevance", "price_asc", "price_desc", "rating", "newest"])
    .optional(),
  query: z.string().max(200).optional(),
});

export type CreateProductFormData = z.infer<typeof createProductSchema>;
export type UpdateProductFormData = z.infer<typeof updateProductSchema>;
export type ProductFiltersFormData = z.infer<typeof productFiltersSchema>;
