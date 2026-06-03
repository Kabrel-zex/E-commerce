import { z } from "zod";

const orderItemSchema = z.object({
  productId: z.string().uuid("ID produit invalide"),
  variantId: z.string().uuid("ID variante invalide").optional(),
  quantity: z
    .number()
    .int("La quantité doit être un nombre entier")
    .positive("La quantité doit être positive")
    .max(1000, "Quantité maximale dépassée"),
  unitPrice: z.number().positive("Le prix unitaire doit être positif"),
});

export const createOrderSchema = z.object({
  buyerId: z.string().uuid("ID acheteur invalide"),
  vendorId: z.string().uuid("ID vendeur invalide"),
  shopId: z.string().uuid("ID boutique invalide").optional(),
  paymentMethod: z.enum(["STRIPE", "MOBILE_MONEY", "CASH_ON_DELIVERY"], {
    message: "Méthode de paiement invalide",
  }),
  items: z
    .array(orderItemSchema)
    .min(1, "La commande doit contenir au moins un article")
    .max(100, "Trop d'articles dans la commande"),
  shippingAmount: z
    .number()
    .min(0, "Le montant de livraison ne peut pas être négatif"),
  notes: z.string().max(500, "Les notes sont trop longues").optional(),
  deliveryAddress: z
    .object({
      firstName: z.string().min(1, "Prénom requis").max(100),
      lastName: z.string().min(1, "Nom requis").max(100),
      addressLine1: z.string().min(5, "Adresse requise").max(200),
      addressLine2: z.string().max(200).optional(),
      city: z.string().min(2, "Ville requise").max(100),
      postalCode: z.string().min(3, "Code postal requis").max(20),
      country: z.string().length(2, "Code pays invalide (ISO 3166-1 alpha-2)"),
      phone: z
        .string()
        .regex(/^\+?[1-9]\d{1,14}$/, "Numéro de téléphone invalide"),
    })
    .optional(),
});

export const cancelOrderSchema = z.object({
  reason: z
    .string()
    .min(10, "Veuillez fournir une raison (minimum 10 caractères)")
    .max(500, "La raison est trop longue")
    .optional(),
});

export type CreateOrderFormData = z.infer<typeof createOrderSchema>;
export type CancelOrderFormData = z.infer<typeof cancelOrderSchema>;
export type OrderItemFormData = z.infer<typeof orderItemSchema>;
