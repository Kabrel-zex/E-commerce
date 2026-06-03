# Rapport de Vérification des Formulaires

**Date**: 27 Mai 2026  
**Objectif**: Vérifier que tous les formulaires utilisent les bonnes données et validations Zod

---

## ✅ Corrections effectuées

### 1. **Schéma Auth** (`lib/validations/auth.schema.ts`)
- ✅ Corrigé import Zod: `import { z } from "zod"` (au lieu de `"zod/v4"`)
- ✅ Corrigé méthode email: `z.string().email()` (au lieu de `z.email()`)
- ✅ Appliqué à tous les schémas: `loginSchema`, `registerSchema`, `registerB2BSchema`

### 2. **Nouveaux schémas créés**

#### `lib/validations/address.ts`
```typescript
export const addressSchema = z.object({
  firstName, lastName, company?, addressLine1, addressLine2?,
  city, state?, postalCode, country (ISO 3166-1), phone (E.164), isDefault
});
```
- ✅ Validation complète adresse
- ✅ Format téléphone E.164
- ✅ Code pays ISO 3166-1 alpha-2

#### `lib/validations/profile.ts`
```typescript
export const profileSchema = z.object({
  firstName, lastName, email, phone?, avatar?
});

export const changePasswordSchema = z.object({
  currentPassword, newPassword, confirmPassword
}).refine(...);
```
- ✅ Validation profil utilisateur
- ✅ Changement mot de passe avec confirmation

#### `lib/validations/return.ts`
```typescript
export const returnRequestSchema = z.object({
  orderId (UUID), reason (enum), description (10-1000 chars), images?
});
```
- ✅ Validation demande retour
- ✅ Enum raisons: defective, wrong_item, not_as_described, changed_mind, damaged_in_shipping, other

### 3. **Formulaire Shop corrigé** (`app/seller/shops/new/page.tsx`)
- ✅ Ajouté `zodResolver(createShopSchema)`
- ✅ Utilisé `CreateShopFormData` au lieu de `ShopFormData`
- ✅ Supprimé mapping manuel, utilise directement `data`
- ✅ Theme correctement structuré: `{ primaryColor, secondaryColor }`

---

## ⚠️ Corrections restantes nécessaires

### Haute priorité

#### 1. **Formulaire Produit** (`app/seller/products/new/page.tsx`)
**Problème**: N'utilise pas le schéma Zod créé

**À faire**:
```typescript
// Ajouter l'import
import { zodResolver } from "@hookform/resolvers/zod";
import { createProductSchema, type CreateProductFormData } from "@/lib/validations/product";

// Modifier useForm
const { register, handleSubmit, formState: { errors } } = useForm<CreateProductFormData>({
  resolver: zodResolver(createProductSchema),
});

// Adapter onSubmit
const onSubmit = async (data: CreateProductFormData) => {
  await vendorApi.createProduct({
    ...data,
    vendorId: currentVendorId, // À récupérer du store
    tags: data.tags || [],
  });
};
```

**Incohérence**: Le formulaire envoie `variants` mais le DTO back-end n'en a pas. À supprimer ou adapter.

#### 2. **Formulaire Adresse** (`app/account/addresses/new/page.tsx`)
**À faire**:
```typescript
import { zodResolver } from "@hookform/resolvers/zod";
import { addressSchema, type AddressFormData } from "@/lib/validations/address";

const { register, handleSubmit, formState: { errors } } = useForm<AddressFormData>({
  resolver: zodResolver(addressSchema),
});
```

#### 3. **Formulaire Profil** (`app/account/profile/page.tsx`)
**À faire**:
```typescript
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema, type ProfileFormData } from "@/lib/validations/profile";

const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormData>({
  resolver: zodResolver(profileSchema),
  defaultValues: {
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
  },
});
```

#### 4. **Formulaire Retour** (`app/account/returns/new/page.tsx`)
**À faire**:
```typescript
import { zodResolver } from "@hookform/resolvers/zod";
import { returnRequestSchema, type ReturnRequestFormData } from "@/lib/validations/return";

const { register, handleSubmit, formState: { errors } } = useForm<ReturnRequestFormData>({
  resolver: zodResolver(returnRequestSchema),
});
```

### Moyenne priorité

#### 5. **Formulaire Register** (`app/(auth)/register/page.tsx`)
**Problème**: Mapping `accountType` → `role` incorrect

**À corriger**:
```typescript
const onSubmit = async (data: RegisterFormData) => {
  // Mapper accountType vers role
  const roleMap = {
    "Particulier": "B2C_BUYER",
    "B2B": "B2B_BUYER",
    "Vendeur": "VENDOR",
  } as const;

  const res = await authApi.register({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    password: data.password,
    name: `${data.firstName} ${data.lastName}`,
    phone: data.phone || undefined,
    role: roleMap[data.accountType],
  });
  // ...
};
```

---

## 📊 État actuel des formulaires

| Formulaire | Validation Zod | Synchronisé back-end | Status |
|-----------|----------------|---------------------|--------|
| Login | ✅ | ✅ | ✅ OK |
| Register | ✅ | ⚠️ Mapping incorrect | ⚠️ À corriger |
| Forgot Password | ✅ | ✅ | ✅ OK |
| Reset Password | ✅ | ✅ | ✅ OK |
| Shop (new) | ✅ | ✅ | ✅ OK (corrigé) |
| Product (new) | ❌ | ⚠️ Incohérence variants | ❌ À corriger |
| Profile | ❌ | ✅ | ❌ À corriger |
| Address (new) | ❌ | ✅ | ❌ À corriger |
| Return (new) | ❌ | N/A | ❌ À corriger |

**Statistiques**:
- **Formulaires totaux**: 9
- **Avec validation Zod**: 5 (55%)
- **Sans validation**: 4 (45%)
- **Synchronisés back-end**: 7 (78%)

---

## 🎯 Actions prioritaires

### Immédiat (< 30 min)

1. ✅ **Corriger auth.schema.ts** - FAIT
2. ✅ **Créer address.ts** - FAIT
3. ✅ **Créer profile.ts** - FAIT
4. ✅ **Créer return.ts** - FAIT
5. ✅ **Corriger formulaire Shop** - FAIT
6. ⏳ **Corriger formulaire Product** - EN ATTENTE
7. ⏳ **Corriger formulaire Address** - EN ATTENTE
8. ⏳ **Corriger formulaire Profile** - EN ATTENTE
9. ⏳ **Corriger formulaire Return** - EN ATTENTE
10. ⏳ **Corriger mapping Register** - EN ATTENTE

### Court terme (< 1h)

11. Ajouter `noValidate` à tous les `<form>`
12. Ajouter `aria-invalid` aux champs en erreur
13. Ajouter `role="alert"` aux messages d'erreur
14. Tester tous les formulaires end-to-end

### Moyen terme (< 2h)

15. Résoudre incohérence Product variants (back-end ou front-end)
16. Ajouter validation côté back-end:
    - `@Size(min=1)` sur `OrderCreateRequest.items`
    - `@Pattern` pour email/phone dans `CreateVendorRequest`
17. Créer tests unitaires pour schémas Zod
18. Créer tests E2E pour formulaires critiques

---

## 🔒 Améliorations sécurité

### Déjà implémenté
- ✅ Validation Zod stricte (types, longueurs, formats)
- ✅ Regex validation (email, téléphone E.164, IBAN, UUID)
- ✅ Messages d'erreur en français
- ✅ Validation mot de passe fort (8 chars, maj, min, chiffre, spécial)

### À implémenter
- ⏳ Rate limiting sur formulaires (throttling)
- ⏳ CSRF tokens
- ⏳ Sanitization HTML (DOMPurify)
- ⏳ Captcha sur register/login
- ⏳ Validation double (client + serveur)

---

## 📝 Notes techniques

### Conventions respectées
- ✅ Tous les schémas dans `lib/validations/`
- ✅ Export types avec `z.infer<typeof schema>`
- ✅ Nommage cohérent: `*Schema`, `*FormData`
- ✅ Messages d'erreur en français
- ✅ Validation stricte (min/max, regex, enum)

### Patterns utilisés
- ✅ `zodResolver` pour React Hook Form
- ✅ `.refine()` pour validations complexes
- ✅ `.optional()` pour champs facultatifs
- ✅ `.default()` pour valeurs par défaut
- ✅ `.trim()` pour nettoyer strings
- ✅ `.toUpperCase()` pour normaliser

---

## ✨ Conclusion

**Progrès**: 5/9 formulaires avec validation Zod (55%)  
**Schémas créés**: 3 nouveaux (address, profile, return)  
**Corrections**: 2 formulaires corrigés (auth.schema, shop)

**Prochaine étape**: Appliquer zodResolver aux 4 formulaires restants (Product, Address, Profile, Return) et corriger le mapping Register.

**Temps estimé restant**: ~40 minutes pour compléter toutes les corrections.
