import { z } from "zod";

export const createVendorSchema = z.object({
  userId: z.string().uuid("ID utilisateur invalide"),
  name: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères")
    .trim(),
  description: z
    .string()
    .max(1000, "La description est trop longue")
    .optional(),
  logo: z.string().url("URL du logo invalide").optional(),
  banner: z.string().url("URL de la bannière invalide").optional(),
  email: z.string().email("Email invalide").optional(),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Numéro de téléphone invalide (format E.164)")
    .optional(),
  payoutMethod: z
    .enum(["BANK_TRANSFER", "MOBILE_MONEY", "PAYPAL"], {
      message: "Méthode de paiement invalide",
    })
    .optional(),
  payoutReference: z.string().max(100).optional(),
  bankName: z.string().max(100).optional(),
  bankAccount: z
    .string()
    .regex(/^[A-Z]{2}\d{2}[A-Z0-9]{1,30}$/, "IBAN invalide")
    .optional(),
});

export const updateVendorSchema = createVendorSchema
  .partial()
  .omit({ userId: true });

export const createShopSchema = z.object({
  name: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères")
    .trim(),
  description: z
    .string()
    .max(1000, "La description est trop longue")
    .optional(),
  logo: z.string().url("URL du logo invalide").optional(),
  banner: z.string().url("URL de la bannière invalide").optional(),
  domain: z
    .string()
    .regex(
      /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/,
      "Nom de domaine invalide (lettres minuscules, chiffres et tirets uniquement)",
    )
    .optional(),
  theme: z
    .object({
      primaryColor: z.string().regex(/^#[0-9A-F]{6}$/i, "Couleur invalide"),
      accentColor: z.string().regex(/^#[0-9A-F]{6}$/i, "Couleur invalide"),
      layout: z.enum(["grid", "list", "carousel"]).optional(),
    })
    .optional(),
});

export const updateShopSchema = createShopSchema.partial().extend({
  status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]).optional(),
});

export type CreateVendorFormData = z.infer<typeof createVendorSchema>;
export type UpdateVendorFormData = z.infer<typeof updateVendorSchema>;
export type CreateShopFormData = z.infer<typeof createShopSchema>;
export type UpdateShopFormData = z.infer<typeof updateShopSchema>;
