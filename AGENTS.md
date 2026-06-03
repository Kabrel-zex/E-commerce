# CLAUDE.md — ShopConnect Frontend (Next.js 14)

> Règles de travail pour Claude sur le frontend ShopConnect.  
> Ce fichier est la **source de vérité** du projet. Il est lu automatiquement à chaque session.
>
> <!-- Dernière vérification : 2025-05 -->

---

## ⚡ Quick Commands

```bash
pnpm dev              # Démarrer le serveur de développement (port 3000)
pnpm build            # Build de production
pnpm typecheck        # Vérification TypeScript (sans compiler)
pnpm lint             # ESLint + Prettier check
pnpm test             # Tests unitaires (Vitest)
pnpm test:e2e         # Tests E2E (Playwright — nécessite pnpm dev actif)
pnpm db:studio        # Interface visuelle Prisma (si applicable)
```

/godmode
/L99

---

## 🗺️ Architecture du projet

```
shopconnect-frontend/
├── app/                        # App Router Next.js 14
│   ├── (auth)/                 # login, register, oauth/callback
│   ├── (shop)/                 # Boutique publique (accueil, search, products, vendors, categories)
│   ├── (buyer)/                # Espace acheteur protégé (cart, checkout, orders, profile)
│   ├── (vendor)/               # Espace vendeur protégé (dashboard, products, orders, settings)
│   ├── (admin)/                # Back-office admin protégé (dashboard, vendors, moderation)
│   └── api/                    # BFF : auth/[...nextauth], revalidate
├── components/
│   ├── ui/                     # Composants atomiques (shadcn/ui + custom)
│   ├── features/               # Composants métier (ProductCard, CartItem…)
│   └── layouts/                # Layouts partagés
├── lib/
│   ├── api/                    # Clients API (fetch wrappers — JAMAIS de fetch direct dans les composants)
│   ├── auth/                   # Configuration NextAuth.js v5
│   ├── hooks/                  # React hooks personnalisés
│   ├── store/                  # État global Zustand (un fichier par domaine)
│   ├── utils/                  # Utilitaires purs (formatPrice, formatDate…)
│   └── validations/            # Schémas Zod
├── types/                      # Types TypeScript globaux (api.ts = miroir des DTOs Java)
├── public/                     # Assets statiques
└── middleware.ts               # Protection des routes + i18n
```

**Backend** : 14 microservices Java consommés via l'API Gateway (`:8080`).

**Règles absolues sur les dépendances :**

- **TOUJOURS** préférer les primitives Next.js (`next/image`, `next/font`, `next/link`) aux équivalents tiers.
- **shadcn/ui** est la seule bibliothèque UI — pas d'alternatives sans justification écrite.
- **Zod** est le seul validateur — pas de Yup, Joi ou autre.
- **Zustand** pour l'état global — **JAMAIS** Redux, Recoil ou Context API pour l'état complexe.
- **SWR** pour le data fetching client — pas de React Query (cohérence du projet).
- Avant tout nouveau package : vérifier taille sur `bundlephobia.com`, maintenance et licence.

---

## 2. COMPORTEMENT DE CLAUDE

### Avant toute modification, TOUJOURS :

1. Lire le composant existant **entièrement** — ne jamais supposer sa structure.
2. Vérifier si un composant similaire existe déjà dans `components/ui/` ou `components/features/`.
3. Identifier les dépendances : ce composant est-il consommé ailleurs ? Un changement de props casse-t-il quelque chose ?
4. Signaler tout **changement breaking** (renommage de props, suppression d'export) avant de l'appliquer.

### Ce que Claude ne fait JAMAIS

```
❌ Secrets ou tokens dans le code client (NEXT_PUBLIC_ uniquement pour les valeurs non sensibles)
❌ `any` TypeScript sans commentaire justificatif
❌ fetch() direct dans un composant React — passer par lib/api/ ou les hooks
❌ useEffect pour du data fetching — utiliser Server Components ou SWR
❌ Mutation d'état Zustand dans un composant de rendu
❌ Images sans attribut alt (accessibilité)
❌ console.log laissé en production
❌ Données utilisateur interpolées directement dans le HTML (XSS)
❌ dangerouslySetInnerHTML sans DOMPurify
❌ Secrets dans les variables NEXT_PUBLIC_
❌ Token JWT dans localStorage ou sessionStorage
❌ index React comme key dans des listes dynamiques
```

---

## 3. TYPESCRIPT — RÈGLES STRICTES

**`tsconfig.json` obligatoire :**

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

**Interface vs Type :**

```typescript
// ✅ interface pour les props et les objets (extensibles)
interface ProductCardProps {
  product: Product;
  isB2B?: boolean;
  onAddToCart?: (productId: string) => void;
}

// ✅ type pour les unions et alias
type SortOrder =
  | "price_asc"
  | "price_desc"
  | "newest"
  | "popular"
  | "relevance";
```

**Interdictions de typage :**

```typescript
// ❌ Utiliser unknown + type-guard
function process(data: any) { ... }

// ❌ Utiliser des types explicites
const result = {} as MyType;

// ❌ Utiliser unknown ou le type réel
catch (error: any) { ... }

// ✅ Correct
catch (error: unknown) {
  if (error instanceof Error) { ... }
}
```

**Types partagés avec le backend** dans `types/api.ts` — miroir fidèle des DTOs Java :

```typescript
export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  priceB2C: number;
  priceB2B?: number;
  currency: "XOF" | "EUR" | "USD";
  status: "DRAFT" | "PENDING_REVIEW" | "PUBLISHED" | "REJECTED" | "ARCHIVED";
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}
```

---

## 4. COMPOSANTS — ARCHITECTURE

### Règle Server / Client Components

**Par défaut : Server Component.** Ajouter `'use client'` uniquement si nécessaire.

| `'use client'` requis             | Garder Server Component        |
| --------------------------------- | ------------------------------ |
| `useState`, `useEffect`, `useRef` | fetch de données (async/await) |
| Gestionnaires onClick             | Accès cookies/headers          |
| Bibliothèques tierces (recharts…) | Composants sans interactivité  |
| `useRouter`, `usePathname`        | Layouts statiques, données SEO |

**Règle du push-down** : si seulement une petite partie nécessite `'use client'`, extraire cette partie en sous-composant client.

```tsx
// ❌ Tout le composant devient client à cause d'un bouton
"use client";
export default function ProductPage({ product }: Props) {
  return (
    <div>
      <h1>{product.name}</h1>
      <AddToCartButton product={product} />
    </div>
  );
}

// ✅ Seul le bouton est client
export default function ProductPage({ product }: Props) {
  // Server Component
  return (
    <div>
      <h1>{product.name}</h1>
      <AddToCartButton product={product} /> {/* Composant client isolé */}
    </div>
  );
}
```

### Structure standard d'un composant

```tsx
import { type FC } from "react";
import { cn } from "@/lib/utils";

// 1. Types/interfaces en premier
interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary" | "danger";
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

// 2. Fonction nommée (pas de flèche anonyme — meilleur debugging)
const Button: FC<ButtonProps> = ({
  label,
  variant = "primary",
  isLoading = false,
  disabled = false,
  onClick,
  className,
}) => {
  // 3. Hooks (ordre stable)
  // 4. Handlers
  // 5. Rendu
  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-md font-medium transition-colors",
        variant === "primary" && "bg-blue-600 text-white hover:bg-blue-700",
        variant === "secondary" &&
          "bg-gray-100 text-gray-900 hover:bg-gray-200",
        variant === "danger" && "bg-red-600 text-white hover:bg-red-700",
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      {isLoading ? <Spinner className="h-4 w-4" /> : label}
    </button>
  );
};

// 6. Export nommé (tree-shaking + refactoring facilités)
export { Button };
export type { ButtonProps };
```

### Conventions de nommage

| Élément     | Convention        | Exemple            |
| ----------- | ----------------- | ------------------ |
| Composants  | PascalCase        | `ProductCard.tsx`  |
| Hooks       | `use` + camelCase | `useCart.ts`       |
| Utilitaires | camelCase         | `formatPrice.ts`   |
| Types       | PascalCase        | `ProductDTO`       |
| Constantes  | UPPER_SNAKE_CASE  | `MAX_CART_ITEMS`   |
| Dossiers    | kebab-case        | `product-details/` |

### Index files

```typescript
// components/features/product/index.ts
export { ProductCard } from "./ProductCard";
export { ProductGallery } from "./ProductGallery";
export type { ProductCardProps } from "./ProductCard";
```

---

## 5. DATA FETCHING

### Server Components (préféré)

```tsx
// app/(shop)/products/[slug]/page.tsx
export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();
  return <ProductDetails product={product} />;
}

export async function generateMetadata({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  return {
    title: `${product?.name} — ShopConnect`,
    description: product?.shortDescription,
    openGraph: { images: [product?.primaryImageUrl ?? ""] },
  };
}
```

### Client Components avec SWR

```tsx
"use client";
export function useCart(cartId: string) {
  const { data, error, isLoading, mutate } = useSWR<CartDTO>(
    cartId ? `/api/cart?cartId=${cartId}` : null,
    fetcher,
    { revalidateOnFocus: true, dedupingInterval: 2000 },
  );
  return { cart: data, isLoading, isError: !!error, refresh: mutate };
}
```

### Couche API (`lib/api/`)

**TOUTES les requêtes passent par `lib/api/`** — jamais de `fetch()` direct dans les composants.

```typescript
// lib/api/catalog.ts
export async function getProductBySlug(
  slug: string,
): Promise<ProductDTO | null> {
  try {
    const response = await apiClient.get<ApiResponse<ProductDTO>>(
      `/catalog/products/${slug}`,
    );
    return response.data.data ?? null;
  } catch (error) {
    if (isNotFoundError(error)) return null;
    throw error; // Laisser remonter les autres erreurs
  }
}
```

### BFF — API Routes (`app/api/`)

Utiliser uniquement pour :

- Masquer les tokens JWT (ne jamais les exposer au browser).
- Proxy d'appels nécessitant des secrets serveur.
- Revalidation du cache (`revalidateTag`, `revalidatePath`).

---

## 6. FORMULAIRES ET VALIDATION

**Tous les formulaires** : React Hook Form + Zod.

```typescript
// lib/validations/auth.ts
export const loginSchema = z.object({
  email: z.string().min(1, "L'email est requis").email("Format invalide"),
  password: z.string().min(8, "Minimum 8 caractères"),
});
export type LoginFormData = z.infer<typeof loginSchema>;
```

```tsx
// ✅ Form complet
export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {" "}
      {/* noValidate : Zod gère la validation */}
      <input
        id="email"
        type="email"
        {...register("email")}
        aria-invalid={!!errors.email}
      />
      {errors.email && <p role="alert">{errors.email.message}</p>}
    </form>
  );
}
```

**Règles** : `noValidate` sur chaque `<form>` · `aria-invalid` sur les champs en erreur · `role="alert"` sur les messages d'erreur · Ne jamais stocker les données de formulaire dans le state global.

---

## 7. ÉTAT GLOBAL (ZUSTAND)

```typescript
// lib/store/cart.store.ts — un fichier par domaine
export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cartId: null,
      itemCount: 0,
      total: 0,
      currency: "XOF",
      setCartId: (id) => set({ cartId: id }),
      syncFromAPI: (cart) =>
        set({ itemCount: cart.totalItemCount, total: cart.total }),
      clearCart: () => set({ itemCount: 0, total: 0 }),
    }),
    {
      name: "shopconnect-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ cartId: state.cartId }), // ✅ Persister uniquement cartId
    },
  ),
);
```

**Règles Zustand :**

```typescript
// ✅ Sélecteur précis (re-render uniquement si itemCount change)
const itemCount = useCartStore((state) => state.itemCount);

// ❌ Re-render à chaque changement du store
const store = useCartStore();
```

- **JAMAIS** persister tokens ou données personnelles — uniquement `cartId`, `langue`.
- Un store par domaine — pas de store global fourre-tout.
- Les actions sont dans le store, pas dans les composants.

---

## 8. STYLING (TAILWIND CSS)

- Tailwind en priorité — pas de CSS-in-JS, pas de `.module.css` sauf cas exceptionnel.
- Utiliser `cn()` pour les classes conditionnelles — jamais de template literals manuels.
- Pas de classes `!important` — revoir la structure si nécessaire.
- Tout pattern de style répété > 3 fois → extraire en composant.

```tsx
// ❌ Style répété partout
<div className="flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm text-green-800">

// ✅ Composant Badge
<Badge variant="success">En stock</Badge>
```

**Design system** dans `tailwind.config.ts` :

```typescript
colors: {
  primary: { 50: '#eff6ff', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' },
  xof: { price: '#1a1a2e', sale: '#dc2626', b2b: '#059669' },
},
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  arabic: ['Noto Sans Arabic', 'sans-serif'],
},
```

---

## 9. PERFORMANCE ET SEO

### Images

**TOUJOURS `next/image`** — jamais de `<img>` natif.

```tsx
<Image
  src={product.primaryImageUrl}
  alt={`Photo de ${product.name}`}
  width={400}
  height={400}
  priority={isAboveFold}
  placeholder="blur"
  blurDataURL={product.blurHash}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
/>
```

### Chargement différé

```tsx
const ProductRecommendations = dynamic(
  () => import("@/components/features/recommendation/ProductRecommendations"),
  { loading: () => <ProductRecommendationsSkeleton />, ssr: false },
);
```

### Streaming avec Suspense

```tsx
export default function SearchPage() {
  return (
    <main>
      <SearchFilters />
      <Suspense fallback={<ProductGridSkeleton />}>
        <SearchResults />
      </Suspense>
    </main>
  );
}
```

### Caching

```typescript
export const revalidate = 3600; // Revalider toutes les heures
export const dynamic = "force-static"; // SSG complet
export const dynamic = "force-dynamic"; // Toujours dynamique

await revalidateTag("products");
await revalidatePath("/products/boubou-basin");
```

---

## 10. ACCESSIBILITÉ (WCAG 2.1 AA)

- Navigation clavier complète (`Tab`, `Enter`, `Escape`, flèches).
- Ratio de contraste : 4.5:1 texte normal, 3:1 texte grand.
- Jamais de couleur comme seul indicateur d'état.

```tsx
// ✅ Focus visible
className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"

// ✅ Bouton avec état de chargement accessible
<button aria-busy={isLoading} aria-label={isLoading ? 'Ajout en cours...' : 'Ajouter au panier'}>
  {isLoading ? <Spinner aria-hidden="true" /> : <ShoppingCart aria-hidden="true" />}
  <span className="sr-only">{isLoading ? 'Ajout en cours...' : 'Ajouter au panier'}</span>
</button>

// ✅ Skip link obligatoire dans chaque layout
<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 bg-primary-600 text-white px-4 py-2 rounded">
  Aller au contenu principal
</a>
```

---

## 11. INTERNATIONALISATION (i18n)

```typescript
// next.config.ts
i18n: { locales: ['fr', 'en', 'wo'], defaultLocale: 'fr', localeDetection: true }
```

**Prix XOF** — toujours via `formatPrice()`, jamais manuellement :

```typescript
// lib/utils/price.ts
export function formatPrice(
  amount: number,
  currency = "XOF",
  locale = "fr-SN",
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "XOF" ? 0 : 2,
  }).format(amount);
}
// formatPrice(45000) → "45 000 FCFA"
```

**Dates** — `Intl.DateTimeFormat` uniquement, toujours `Africa/Dakar` :

```typescript
export function formatDate(date: string | Date, locale = "fr-SN"): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "Africa/Dakar",
  }).format(new Date(date));
}
// ❌ new Date(date).toLocaleDateString('fr-FR') — format hardcodé interdit
```

---

## 12. SÉCURITÉ FRONTEND

```tsx
// ❌ Injection HTML non sanitisée
<div dangerouslySetInnerHTML={{ __html: userInput }} />;

// ✅ Si HTML nécessaire (description produit)
import DOMPurify from "dompurify";
<div
  dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(product.description) }}
/>;
```

**Variables d'environnement :**

```
NEXT_PUBLIC_API_URL=https://api.shopconnect.sn          # ✅ Public (non sensible)
API_GATEWAY_URL=http://gateway-service:8080              # ✅ Serveur uniquement
NEXTAUTH_SECRET=<32-chars-random>                        # ✅ Serveur uniquement
```

**Authentification :**

- JWT uniquement dans les cookies `HttpOnly` gérés par NextAuth — jamais `localStorage`.
- Lire le rôle via `session.user.role` (NextAuth) — jamais depuis le token décodé côté client.
- Refresh du token géré dans le callback `jwt` — ne pas implémenter manuellement.

**Headers de sécurité** dans `next.config.ts` : `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`.

---

## 13. TESTS

**Stack :** Vitest · @testing-library/react · @testing-library/user-event · Playwright

```tsx
// ✅ Test comportement, pas implémentation
describe("ProductCard", () => {
  it("affiche le nom et le prix", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText("45 000 FCFA")).toBeInTheDocument();
  });

  it("appelle onAddToCart au clic", async () => {
    const onAddToCart = vi.fn();
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />);
    await userEvent.click(
      screen.getByRole("button", { name: /ajouter au panier/i }),
    );
    expect(onAddToCart).toHaveBeenCalledWith(mockProduct.id);
  });
});
```

**Règles :**

- `getByRole`, `getByText` — jamais `getByTestId` sauf nécessité absolue.
- **MSW** (Mock Service Worker) pour les requêtes API dans les tests — jamais de vrais appels réseau.
- Fixtures centralisées dans `tests/fixtures/`.
- Couverture minimale : **70% composants features**, **90% utilitaires**.

---

## 14. CHECKLIST AVANT MERGE

### Fonctionnalité

- [ ] Responsive : mobile, tablette, desktop.
- [ ] États de chargement (skeleton) implémentés.
- [ ] États d'erreur affichés à l'utilisateur.
- [ ] États vides (`EmptyState`) gérés.

### Performance

- [ ] Pas de `useEffect` pour du data fetching — Server Component ou SWR.
- [ ] Images avec `next/image`, `sizes` et `alt`.
- [ ] Composants lourds chargés dynamiquement si non critiques.
- [ ] Pas de re-renders inutiles.

### Accessibilité

- [ ] Navigation clavier : Tab + Enter + Escape.
- [ ] `aria-*` sur tous les éléments interactifs sans texte visible.
- [ ] Contraste vérifié (≥ 4.5:1).
- [ ] `aria-live` sur les actions asynchrones.

### Sécurité

- [ ] Aucun `dangerouslySetInnerHTML` sans `DOMPurify`.
- [ ] Aucun secret dans `NEXT_PUBLIC_`.
- [ ] Toutes les routes protégées couvertes par le middleware.
- [ ] Validation Zod sur tous les formulaires.

### TypeScript

- [ ] Aucun `any` non justifié.
- [ ] Toutes les props typées avec des interfaces.
- [ ] Aucune assertion `as Type` sans vérification préalable.

### Tests

- [ ] Tests unitaires pour la logique métier.
- [ ] Tests E2E pour les flux critiques (panier, paiement, login).

---

## 15. DÉCISIONS ARCHITECTURALES (ADRs)

### ADR-001 : SWR plutôt que React Query

**Date :** 2024-01 · **Statut :** Accepté  
**Contexte :** Les deux outils sont équivalents pour notre usage.  
**Décision :** SWR choisi pour sa légèreté et sa cohérence avec l'écosystème Next.js (même équipe Vercel).  
**Conséquence :** Ne pas introduire React Query — utiliser SWR partout pour le data fetching client.

### ADR-002 : Zustand plutôt que Redux

**Date :** 2024-01 · **Statut :** Accepté  
**Contexte :** Redux Toolkit apporte une complexité disproportionnée pour ce projet.  
**Décision :** Zustand — API minimaliste, compatible React Server Components, pas de boilerplate.  
**Conséquence :** Pas de Redux dans le projet. Context API autorisé uniquement pour la composition locale de composants UI.

### ADR-003 : Auth.js v5 (NextAuth) pour l'authentification

**Date :** 2024-02 · **Statut :** Accepté  
**Contexte :** Besoin d'OAuth + credentials + rotation JWT, sans gérer la session manuellement.  
**Décision :** NextAuth v5 avec le callback `jwt` pour la rotation automatique des tokens.  
**Conséquence :** Le JWT ne transite jamais côté client. Le rôle est lu depuis `session.user.role`.

---

## 16. PROBLÈMES COURANTS ET SOLUTIONS

### "Cannot connect to API Gateway"

1. Vérifier que le backend est lancé : `docker ps`
2. Contrôler `API_GATEWAY_URL` dans `.env.local`
3. Tester directement : `curl http://localhost:8080/actuator/health`

### "Erreurs TypeScript après un pull"

1. Clean install : `rm -rf node_modules pnpm-lock.yaml && pnpm install`
2. Vider le cache TS : `pnpm typecheck --force`

### "Tests E2E échouent localement"

1. S'assurer que `pnpm dev` tourne sur le port 3000.
2. Vérifier le fichier `.env.test` (variables spécifiques aux tests).
3. Réinitialiser le state : `pnpm test:e2e --reset-cache --v`

### "Hydration mismatch côté client"

- Cause probable : un composant Server rend quelque chose de différent entre serveur et client.
- Vérifier les `Date.now()`, `Math.random()`, ou l'accès à `window` dans des Server Components.
- Utiliser `suppressHydrationWarning` uniquement en dernier recours et commenter pourquoi.

---

## 17. MISE À JOUR DE CE FICHIER

Mettre à jour ce fichier quand :

- [ ] Ajout d'une dépendance majeure.
- [ ] Changement de pattern architectural.
- [ ] Modification de la structure des dossiers.
- [ ] Ajout de variables d'environnement.
- [ ] Changement de format de réponse API.
- [ ] Nouveau pattern de test.
- [ ] Découverte d'un problème de performance récurrent.
- [ ] Décision de sécurité.

---

## Ressources

- **Architecture** : `/docs/architecture/`
- **API** : `http://localhost:8080/swagger-ui` (Swagger Gateway)
- **Composants** : `pnpm storybook`
- **Cursor rules** : [cursor.directory](https://cursor.directory)
- **CLAUDE.md best practices** : [stevekinney.com/courses/ai-development/claude-dot-md](https://stevekinney.com/courses/ai-development/claude-dot-md)

---

_À placer à la racine de `shopconnect-frontend/`. Committé dans Git — partagé avec toute l'équipe._

/godmode analyse @front-end et @back-end puis utilise les services presentes dans @shopConnect pour ajouter, ameliore et securiser les fonctionnalitees dans @back-end et @front-end . les fonctionnalitees/services presentees dans @shopConnect et pas dans @back-end doivent etre implementees de facon tres securise /L99
