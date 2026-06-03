import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

export const registerSchema = z
  .object({
    firstName: z.string().min(2, "Minimum 2 caractères"),
    lastName: z.string().min(2, "Minimum 2 caractères"),
    email: z.string().email("Email invalide"),
    phone: z.string(),
    name: z.string().optional(),
    accountType: z.enum(["Particulier", "B2B", "Vendeur"]),
    password: z
      .string()
      .min(8, "Minimum 8 caractères")
      .regex(/[A-Z]/, "Au moins une majuscule")
      .regex(/[a-z]/, "Au moins une minuscule")
      .regex(/[0-9]/, "Au moins un chiffre")
      .regex(/[^A-Za-z0-9]/, "Au moins un caractère spécial"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.accountType !== "Particulier" || data.phone, {
    message: "Le numéro de téléphone est requis pour les particuliers",
    path: ["phone"],
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

export const registerB2BSchema = z.object({
  firstName: z.string().min(2, "Minimum 2 caractères"),
  lastName: z.string().min(2, "Minimum 2 caractères"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(8, "numero invalide").max(13, "numero invalide"),
  name: z.string().optional(),
  password: z
    .string()
    .min(8, "Minimum 8 caractères")
    .regex(/[A-Z]/, "Au moins une majuscule")
    .regex(/[a-z]/, "Au moins une minuscule")
    .regex(/[0-9]/, "Au moins un chiffre")
    .regex(/[^A-Za-z0-9]/, "Au moins un caractère spécial"),
  confirmPassword: z.string(),
  companyName: z.string().min(2, "Nom de l'entreprise requis"),
  siren: z
    .string()
    .length(9, "SIREN doit contenir 9 chiffres")
    .regex(/^\d+$/, "SIREN invalide"),
  siret: z
    .string()
    .length(14, "SIRET doit contenir 14 chiffres")
    .regex(/^\d+$/, "SIRET invalide"),
  iban: z.string().min(15, "IBAN invalide").max(34, "IBAN invalide"),
});

export const forgotPasswordSchema = z.object({
  email: z.email("Email invalide"),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Minimum 8 caractères")
      .regex(/[A-Z]/, "Au moins une majuscule")
      .regex(/[0-9]/, "Au moins un chiffre"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

export const twoFactorSchema = z.object({
  code: z
    .string()
    .length(6, "Code à 6 chiffres requis")
    .regex(/^\d+$/, "Chiffres uniquement"),
});

export type RegisterB2BFromData = z.infer<typeof registerB2BSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type TwoFactorFormData = z.infer<typeof twoFactorSchema>;
