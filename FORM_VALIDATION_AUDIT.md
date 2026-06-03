# Audit des Formulaires - Validation et Synchronisation

**Date**: 27 Mai 2026
**Objectif**: Vérifier que tous les formulaires utilisent les bonnes données et validations

---

## ❌ Problèmes critiques identifiés

### 1. **Formulaire Adresse** (`app/account/addresses/new/page.tsx`)
**Problème**: Aucune validation Zod
```typescript
// ❌ ACTUEL: Pas de validation
const { register, handleSubmit, formState: { errors } } = useForm<AddressData>();
```

**Solution**: Créer `addressSchema` dans `lib/validations/address.ts`

---

### 2. **Formulaire Profil** (`app/account/profile/page.tsx`)
**Problème**: Aucune validation Zod
```typescript
// ❌ ACTUEL: Pas de validation
const { register, handleSubmit } = useForm<ProfileForm>();
```

**Solution**: Créer `profileSchema` dans `lib/validations/profile.ts`

---

### 3. **Formulaire Retour** (`app/account/returns/new/page.tsx`)
**Problème**: Aucune validation Zod
```typescript
// ❌ ACTUEL: Validation basique uniquement
{...register("orderId", { required: "Requis" })}
```

**Solution**: Créer `returnSchema` dans `lib/validations/return.ts`

---

### 4. **Formulaire Boutique** (`app/seller/shops/new/page.tsx`)
**Problème**: N'utilise PAS le schéma Zod créé
```typescript
// ❌ ACTUEL: Pas de validation Zod
const { register, handleSubmit, formState: { errors } } = useForm<ShopFormData>();

// ✅ DEVRAIT ÊTRE:
const { register, handleSubmit, formState: { errors } } = useForm<CreateShopFormData>({
  resolver: zodResolver(createShopSchema),
});
```

**Incohérence**: Le type `ShopFormData` ne correspond pas à `CreateShopRequest`
- `ShopFormData` a: `accentColor`, `layout`
- `CreateShopRequest` attend: `theme.secondaryColor`, pas de `layout`

---

### 5. **Formulaire Produit** (`app/seller/products/new/page.tsx`)
**Problème**: N'utilise PAS le schéma Zod créé
```typescript
// ❌ ACTUEL: Pas de validation Zod
const { register, handleSubmit, formState: { errors } } = useForm<ProductFormData>();

// ✅ DEVRAIT ÊTRE:
const { register, handleSubmit, formState: { errors } } = useForm<CreateProductFormData>({
  resolver: zodResolver(createProductSchema),
});
```

**Incohérence**: Le type `ProductFormData` ne correspond pas à `CreateProductPayload`
- `ProductFormData` a: `sku`, `stock`, `tags` (string)
- `CreateProductPayload` attend: `vendorId`, `totalStock`, `tags` (string[])
- Le formulaire envoie `variants` mais le DTO back-end n'en a pas

---

### 6. **Formulaire Register** (`app/(auth)/register/page.tsx`)
**Problème**: Données envoyées ne correspondent pas au schéma
```typescript
// ❌ Le schéma attend 'accountType' mais envoie toujours 'B2C_BUYER'
const res = await authApi.register({
  firstName: data.firstName,
  lastName: data.lastName,
  email: data.email,
  password: data.password,
  name: `${data.firstName} ${data.lastName}`,
  phone: data.phone || undefined,
  role: "B2C_BUYER", // ❌ Hardcodé, devrait utiliser data.accountType
});
```

**Solution**: Mapper `accountType` vers `role` correctement

---

### 7. **Schéma Auth** (`lib/validations/auth.schema.ts`)
**Problème**: Import incorrect de Zod
```typescript
// ❌ ACTUEL
import { z } from "zod/v4";

// ✅ DEVRAIT ÊTRE
import { z } from "zod";
```

**Problème**: Méthode `.email()` incorrecte
```typescript
// ❌ ACTUEL
email: z.email("Email invalide"),

// ✅ DEVRAIT ÊTRE
email: z.string().email("Email invalide"),
```

---

## ⚠️ Schémas Zod manquants

### À créer immédiatement:

1. **`lib/validations/address.ts`**
   - `addressSchema`: Validation adresse complète
   - Doit correspondre à `deliveryAddress` dans `orderSchema`

2. **`lib/validations/profile.ts`**
   - `profileSchema`: Validation mise à jour profil
   - Champs: firstName, lastName, email, phone, avatar

3. **`lib/validations/return.ts`**
   - `returnRequestSchema`: Validation demande retour
   - Champs: orderId (UUID), reason (enum), description

---

## 📋 Incohérences Types Front-end ↔ Back-end

### Product

| Front-end (`ProductFormData`) | Back-end (`ProductCreateRequest`) | Status |
|-------------------------------|-----------------------------------|--------|
| `sku` | ❌ N'existe pas | À supprimer |
| `stock` | ❌ N'existe pas | À remplacer par `totalStock` |
| `tags` (string) | `tags` (List<String>) | ⚠️ À convertir |
| ❌ Manque `vendorId` | `vendorId` (UUID) | À ajouter |
| `variants` | ❌ N'existe pas | À supprimer |

### Shop

| Front-end (`ShopFormData`) | Back-end (`CreateShopRequest`) | Status |
|----------------------------|--------------------------------|--------|
| `accentColor` | ❌ N'existe pas | À mapper vers `theme.secondaryColor` |
| `layout` | ❌ N'existe pas | À supprimer ou ajouter au back-end |
| `primaryColor` | `theme.primaryColor` | ⚠️ À nester |

### Register

| Front-end (`RegisterFormData`) | Back-end (`RegisterRequest`) | Status |
|-------------------------------|------------------------------|--------|
| `accountType` (enum) | ❌ N'existe pas | À mapper vers `role` |
| `confirmPassword` | ❌ N'existe pas | ✅ OK (validation front uniquement) |

---

## 🔧 Actions correctives prioritaires

### Haute priorité (Critique)

1. **Corriger import Zod** dans `auth.schema.ts`
2. **Ajouter zodResolver** aux formulaires:
   - `app/seller/shops/new/page.tsx`
   - `app/seller/products/new/page.tsx`
3. **Créer schémas manquants**:
   - `address.ts`
   - `profile.ts`
   - `return.ts`

### Moyenne priorité

4. **Synchroniser types Product**:
   - Supprimer `sku`, `stock`, `variants` de `ProductFormData`
   - Ajouter `vendorId`, `totalStock`
   - Convertir `tags` string → string[]

5. **Synchroniser types Shop**:
   - Mapper `accentColor` → `theme.secondaryColor`
   - Nester `primaryColor` dans `theme`

6. **Corriger logique Register**:
   - Mapper `accountType` → `role` correctement
   - Gérer les 3 types: Particulier, B2B, Vendeur

### Basse priorité

7. **Ajouter validation côté back-end**:
   - `@Size(min=1)` sur `OrderCreateRequest.items`
   - `@Pattern` pour email/phone dans `CreateVendorRequest`

---

## ✅ Formulaires corrects (avec validation Zod)

- ✅ **Login** (`app/(auth)/login/page.tsx`)
  - Utilise `loginSchema`
  - zodResolver configuré
  
- ✅ **Register** (`app/(auth)/register/page.tsx`)
  - Utilise `registerSchema`
  - zodResolver configuré
  - ⚠️ Mais mapping `accountType` → `role` incorrect

- ✅ **Forgot Password** (`app/(auth)/forgot-password/page.tsx`)
  - Utilise `forgotPasswordSchema`
  - zodResolver configuré

- ✅ **Reset Password** (`app/(auth)/reset-password/page.tsx`)
  - Utilise `resetPasswordSchema`
  - zodResolver configuré

---

## 📊 Statistiques

- **Formulaires totaux**: 10
- **Avec validation Zod**: 4 (40%)
- **Sans validation**: 6 (60%)
- **Incohérences types**: 3 (Product, Shop, Register)
- **Schémas manquants**: 3 (address, profile, return)

---

## 🎯 Plan d'action

### Étape 1: Corriger auth.schema.ts (5 min)
- Corriger import Zod
- Corriger méthode `.email()`

### Étape 2: Créer schémas manquants (15 min)
- `address.ts`
- `profile.ts`
- `return.ts`

### Étape 3: Appliquer validations (20 min)
- Ajouter zodResolver aux 6 formulaires
- Corriger types incohérents

### Étape 4: Synchroniser avec back-end (10 min)
- Aligner `ProductFormData` avec `ProductCreateRequest`
- Aligner `ShopFormData` avec `CreateShopRequest`
- Corriger mapping Register

**Temps total estimé**: ~50 minutes
