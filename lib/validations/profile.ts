import { z } from "zod";

export const profileSchema = z.object({
  firstName: z
    .string()
    .min(2, "Minimum 2 caractères")
    .max(100, "Prénom trop long")
    .trim(),
  lastName: z
    .string()
    .min(2, "Minimum 2 caractères")
    .max(100, "Nom trop long")
    .trim(),
  email: z.string().email("Email invalide"),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Numéro de téléphone invalide (format E.164)")
    .optional(),
  avatar: z.string().url("URL d'avatar invalide").optional(),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Mot de passe actuel requis"),
    newPassword: z
      .string()
      .min(8, "Minimum 8 caractères")
      .regex(/[A-Z]/, "Au moins une majuscule")
      .regex(/[a-z]/, "Au moins une minuscule")
      .regex(/[0-9]/, "Au moins un chiffre")
      .regex(/[^A-Za-z0-9]/, "Au moins un caractère spécial"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

export type ProfileFormData = z.infer<typeof profileSchema>;
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
