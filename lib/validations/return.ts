import { z } from "zod";

export const returnReasonEnum = z.enum([
  "defective",
  "wrong_item",
  "not_as_described",
  "changed_mind",
  "damaged_in_shipping",
  "other",
]);

export const returnRequestSchema = z.object({
  orderId: z.string().uuid("ID de commande invalide"),
  reason: returnReasonEnum,
  description: z
    .string()
    .min(10, "Veuillez fournir une description détaillée (minimum 10 caractères)")
    .max(1000, "Description trop longue"),
  images: z.array(z.string().url("URL d'image invalide")).max(5).optional(),
});

export type ReturnReason = z.infer<typeof returnReasonEnum>;
export type ReturnRequestFormData = z.infer<typeof returnRequestSchema>;
