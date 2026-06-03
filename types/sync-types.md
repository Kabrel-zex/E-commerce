# Synchronisation des Types Back-end ↔ Front-end

Ce fichier documente la correspondance exacte entre les DTOs Java (back-end) et les interfaces TypeScript (front-end).

## ✅ Règles de synchronisation

1. **Nommage**: Les types front-end doivent correspondre exactement aux DTOs Java
2. **Champs**: Tous les champs du DTO Java doivent être présents dans le type TypeScript
3. **Types**: Respecter la correspondance Java → TypeScript:
   - `UUID` → `string`
   - `BigDecimal` → `number`
   - `LocalDateTime` → `string` (ISO 8601)
   - `LocalDate` → `string` (YYYY-MM-DD)
   - `List<T>` → `T[]`
   - `Map<K,V>` → `Record<K,V>`

## 📋 Types synchronisés

### Auth & User

#### ✅ AuthResponse
**Back-end**: `com.shopconnect.backend.auth.dto.AuthResponse`
**Front-end**: `types/auth.types.ts::AuthResponse`
```typescript
interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}
```

#### ✅ User
**Back-end**: `com.shopconnect.backend.user.dto.UserResponse`
**Front-end**: `types/auth.types.ts::User`
```typescript
interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: Role;
  emailVerified: boolean;
  twoFactorEnabled: boolean;
  createdAt: string;
}
```

### Product

#### ⚠️ À SYNCHRONISER: ProductResponse
**Back-end**: `com.shopconnect.backend.product.dto.ProductResponse`
**Champs manquants dans front-end**:
- `vendorId: UUID` → `vendorId: string`
- `shopId: UUID` → `shopId?: string`
- `totalStock: int` → `totalStock: number`
- `status: ProductStatus` → `status: string`

#### ⚠️ À SYNCHRONISER: ProductCreateRequest
**Back-end**: `com.shopconnect.backend.product.dto.ProductCreateRequest`
**Différences**:
- Front: `CreateProductPayload` avec `variants`
- Back: `ProductCreateRequest` sans `variants` (gestion séparée)

### Order

#### ⚠️ À SYNCHRONISER: OrderResponse
**Back-end**: `com.shopconnect.backend.order.dto.OrderResponse`
**Champs manquants**:
- `shopId: UUID` → `shopId?: string`
- `paid: boolean` → `paid: boolean`

#### ⚠️ À SYNCHRONISER: OrderCreateRequest
**Back-end**: `com.shopconnect.backend.order.dto.OrderCreateRequest`
**Différences**:
- Front: manque `buyerId`, `vendorId`, `shopId`
- Front: manque `shippingAmount`

### Vendor

#### ✅ VendorProfile (synchronisé)
#### ⚠️ CreateVendorRequest - manque validation

### Cart

#### ⚠️ À CRÉER: CartDTO côté front-end
**Back-end**: Utilise Redis, pas de DTO explicite
**Front-end**: `types/cart.types.ts::Cart`
**Action**: Créer `CartResponse` DTO côté back-end

## 🔒 Sécurité - Validations manquantes

### Front-end (Zod schemas à créer)

1. **Product**:
```typescript
// lib/validations/product.ts
export const createProductSchema = z.object({
  title: z.string().min(3).max(200),
  price: z.number().positive(),
  categoryId: z.string().uuid(),
  vendorId: z.string().uuid(),
  shopId: z.string().uuid().optional(),
  // ...
});
```

2. **Order**:
```typescript
// lib/validations/order.ts
export const createOrderSchema = z.object({
  buyerId: z.string().uuid(),
  vendorId: z.string().uuid(),
  items: z.array(orderItemSchema).min(1),
  paymentMethod: z.enum(['STRIPE', 'MOBILE_MONEY', 'CASH_ON_DELIVERY']),
  // ...
});
```

3. **Vendor**:
```typescript
// lib/validations/vendor.ts
export const createVendorSchema = z.object({
  userId: z.string().uuid(),
  name: z.string().min(2).max(100),
  email: z.string().email().optional(),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/).optional(),
  // ...
});
```

### Back-end (Validations Jakarta à renforcer)

1. **ProductCreateRequest**: ✅ Validé
2. **OrderCreateRequest**: ⚠️ Manque validation sur `items` (min 1)
3. **CreateVendorRequest**: ⚠️ Manque validation format email/phone

## 🛡️ Sécurité - Points à renforcer

### Front-end

1. **❌ CRITIQUE**: Tokens JWT dans localStorage
   - **Problème**: Vulnérable aux attaques XSS
   - **Solution**: Utiliser httpOnly cookies via BFF

2. **❌ Input Sanitization**:
   - Ajouter DOMPurify pour tout contenu HTML
   - Valider côté client ET serveur

3. **❌ CSRF Protection**:
   - Implémenter CSRF tokens pour les mutations

4. **❌ Rate Limiting**:
   - Ajouter throttling sur les formulaires

### Back-end

1. **✅ JWT Validation**: Implémenté
2. **⚠️ CORS**: Vérifier configuration stricte
3. **⚠️ Input Validation**: Renforcer avec @Pattern, @Size
4. **❌ Rate Limiting**: À implémenter (Spring Security)
5. **❌ CSRF**: À activer pour les endpoints sensibles

## 📝 Actions prioritaires

### Haute priorité
- [ ] Migrer tokens JWT vers httpOnly cookies
- [ ] Créer tous les schémas Zod de validation
- [ ] Synchroniser types Order/Product/Cart
- [ ] Implémenter CSRF protection
- [ ] Ajouter rate limiting back-end

### Moyenne priorité
- [ ] Créer CartDTO côté back-end
- [ ] Ajouter DOMPurify pour sanitization
- [ ] Renforcer validations Jakarta
- [ ] Documenter tous les endpoints API

### Basse priorité
- [ ] Générer types TypeScript depuis DTOs Java (automatisation)
- [ ] Tests E2E pour OAuth flows
- [ ] Audit sécurité complet
