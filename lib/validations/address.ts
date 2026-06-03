import { z } from "zod";

export const addressSchema = z.object({
  firstName: z
    .string()
    .min(1, "Prénom requis")
    .max(100, "Prénom trop long")
    .trim(),
  lastName: z.string().min(1, "Nom requis").max(100, "Nom trop long").trim(),
  company: z.string().max(100, "Nom d'entreprise trop long").optional(),
  addressLine1: z
    .string()
    .min(5, "Adresse requise (minimum 5 caractères)")
    .max(200, "Adresse trop longue"),
  addressLine2: z.string().max(200, "Adresse trop longue").optional(),
  city: z
    .string()
    .min(2, "Ville requise")
    .max(100, "Nom de ville trop long")
    .trim(),
  state: z.string().max(100, "État/Province trop long").optional(),
  postalCode: z
    .string()
    .min(3, "Code postal requis")
    .max(20, "Code postal invalide")
    .trim(),
  country: z
    .string()
    .length(2, "Code pays invalide (ISO 3166-1 alpha-2)")
    .toUpperCase(),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Numéro de téléphone invalide (format E.164)"),
  isDefault: z.boolean().optional(),
});

export const updateAddressSchema = addressSchema.partial().extend({
  id: z.string().uuid("ID adresse invalide"),
});

export type AddressFormData = z.infer<typeof addressSchema>;
export type UpdateAddressFormData = z.infer<typeof updateAddressSchema>;
