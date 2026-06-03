# Migration shadcn/ui — suivi

> État de la migration progressive **DaisyUI → shadcn/ui** pour le front ShopConnect.
> Les blocks de référence proviennent de <https://ui.shadcn.com/blocks>.

---

## 1. Fondation (terminée)

| Étape                                                           | Statut | Fichier(s) clé(s)                                                                       |
| --------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------- |
| `shadcn@latest init` (style **base-nova**, neutral, CSS vars)   | ✅     | `components.json`, `lib/utils.ts`, `app/globals.css`                                    |
| Installation des primitives                                     | ✅     | `components/ui/*` (30+ composants)                                                      |
| Tokens de thème + `tw-animate-css`                              | ✅     | `app/globals.css`                                                                       |
| `TooltipProvider`, `Toaster` (Sonner) globaux                   | ✅     | `components/layout/providers.tsx`                                                       |
| `AppSidebar` (pattern **sidebar-07**)                           | ✅     | `components/layout/app-sidebar.tsx`                                                     |
| `SiteHeader` (breadcrumb + search + cart/notif)                 | ✅     | `components/layout/site-header.tsx`                                                     |
| `DashboardShell` (SidebarProvider + SidebarInset)               | ✅     | `components/layout/dashboard-shell.tsx`                                                 |
| Nav sections centralisées                                       | ✅     | `config/nav-sections.ts`                                                                |
| Layouts `/account`, `/seller`, `/admin`, `/b2b` branchés        | ✅     | `app/*/layout.tsx`                                                                      |
| FAB d'accès rapide chatbot / messagerie                         | ✅     | `components/layout/quick-access-fab.tsx`                                                |

---

## 2. Pages migrées

| Route                         | Block shadcn de référence   | Notes                                                                        |
| ----------------------------- | --------------------------- | ---------------------------------------------------------------------------- |
| `app/(auth)/layout.tsx`       | **login-04** (2 colonnes)   | Colonne form + colonne marketing dégradée.                                   |
| `app/(auth)/login/page.tsx`   | **login-04** form           | `zodResolver(loginSchema)`, `noValidate`, `aria-invalid`, `role="alert"`.    |
| `app/(auth)/register/page.tsx`| login-04 + onglet de type   | Sélecteur Particulier / B2B / Vendeur.                                       |
| `app/(auth)/register/b2c/page.tsx` | login-04                | Formulaire B2C complet.                                                      |
| `app/(auth)/forgot-password/page.tsx` | login-04 (simplifié) | Alert + validation Zod.                                                      |
| `app/messages/page.tsx`       | sidebar + chat              | Liste conversations, thread temps-réel, modale de création, toasts Sonner.   |
| `app/seller/page.tsx`         | **dashboard-01**            | 4 KPIs, dual-axis chart, donut, bar chart, grille boutiques, table commandes.|

---

## 3. Écarts constatés vs CLAUDE.md

Points à corriger dans un futur chantier — ils ne bloquent pas la migration mais s'en éloignent :

### 🔴 Sécurité / Architecture

1. **JWT dans `localStorage`** (`stores/auth.store.ts`)
   - CLAUDE.md §12 : « JWT uniquement dans les cookies `HttpOnly` gérés par NextAuth — jamais `localStorage` ».
   - Actuel : `accessToken` et `refreshToken` persistés dans `localStorage` + cookie non-HttpOnly.
   - **Action** : migrer l'auth vers NextAuth v5 (ADR-003) et supprimer la persistance Zustand des tokens.

2. **React Query utilisé au lieu de SWR**
   - CLAUDE.md ADR-001 : « SWR choisi pour sa légèreté — ne pas introduire React Query ».
   - Actuel : `@tanstack/react-query` (`components/layout/providers.tsx`, plusieurs pages).
   - **Action** : remplacer progressivement par SWR (`import useSWR from "swr"`). Commencer par les hooks `use-*` en lecture.

3. **Import Google Fonts via CSS `@import`**
   - CLAUDE.md §9 : utiliser `next/font` (pas de fetch réseau bloquant).
   - Actuel : `@import url("https://fonts.googleapis.com/css2?family=Inter...")` dans `globals.css`.
   - **Action** : `import { Inter } from "next/font/google"` dans `app/layout.tsx`.

### 🟡 Qualité

4. **Structure des dossiers**
   - CLAUDE.md §1 : `lib/store/`, `lib/hooks/`.
   - Actuel : `stores/` et `hooks/` à la racine.
   - **Action** : renommage global (+ mise à jour des alias TS).

5. **DaisyUI cohabite toujours** dans `app/globals.css` + nombreuses pages
   - CLAUDE.md §1 : « shadcn/ui est la seule bibliothèque UI ».
   - À retirer une fois toutes les pages migrées : `@plugin "daisyui"`, `daisyui` des devDependencies.

6. **`any` implicite dans certains handlers**
   - Exemple : les formatters Recharts fusionnent mal avec les types ; j'ai utilisé `as never` comme castage ciblé (documenté). À remplacer si Recharts publie des types mieux alignés.

---

## 4. Pages restantes à migrer

### 4.1 Auth (3 pages)
- [ ] `app/(auth)/2fa/page.tsx`
- [ ] `app/(auth)/register/vendor/page.tsx`
- [ ] `app/(auth)/reset-password/page.tsx`
- [ ] `app/(auth)/verify-email/page.tsx`

### 4.2 Store public (13 pages)
- [ ] `app/page.tsx` (landing)
- [ ] `app/(store)/home/page.tsx`
- [ ] `app/(store)/categories/[page|[slug]/page].tsx`
- [ ] `app/(store)/products/[page|[slug]/page].tsx`
- [ ] `app/(store)/cart/page.tsx`
- [ ] `app/(store)/checkout/{page,address,shipping,payment,confirmation}/page.tsx`
- [ ] `app/(store)/chatbot/page.tsx`
- [ ] `app/(store)/promotions/page.tsx`
- [ ] `app/(store)/search/page.tsx`
- [ ] `app/(store)/vendors/[vendorSlug]/page.tsx`

### 4.3 Account (14 pages)
- [ ] `app/account/{page,profile,notifications,wishlist,reviews}`
- [ ] `app/account/orders/{page,[orderId],[orderId]/tracking}`
- [ ] `app/account/addresses/{page,new,[id]/edit}`
- [ ] `app/account/returns/{page,new}`
- [ ] `app/account/security/{page,2fa,sessions}`

### 4.4 Seller (17 pages)
- [x] `app/seller/page.tsx` ✅
- [ ] `app/seller/{shops,products,orders,inventory,promotions,payouts,reviews,settings}`
- [ ] `app/seller/shops/{new}`
- [ ] `app/seller/products/{new,import,[id],[id]/edit}`
- [ ] `app/seller/analytics/{page,products,revenue}`
- [ ] `app/seller/ai-pricing`, `app/seller/b2b-pricing`, `app/seller/onboarding`

### 4.5 Admin (15 pages)
- [ ] `app/admin/{page,analytics,fraud,notifications,settings}`
- [ ] `app/admin/{users,vendors,products,orders,reviews,promotions,b2b}` + sous-routes

### 4.6 B2B (14 pages)
- [ ] `app/b2b/{page,credit}`
- [ ] `app/b2b/{catalog,quotes,orders,invoices,team,recurring-orders}` + sous-routes

**Total restant : ~76 pages.**

---

## 5. Patterns et recettes

### 5.1 Base-ui : `asChild` → `render`

Le style **base-nova** utilise `@base-ui-components/react`, pas Radix. Le composeur de slot est `render={<Element />}` (pas `asChild` + enfant).

```tsx
// ❌ Radix pattern
<Button asChild><Link href="/">Home</Link></Button>

// ✅ Base-ui pattern
<Button render={<Link href="/" />}>Home</Button>
```

Primitives concernées : `Button`, `SidebarMenuButton`, `BreadcrumbLink`, `DropdownMenuTrigger`, `DropdownMenuItem`, `TooltipTrigger`.

### 5.2 Formulaire CLAUDE.md-compliant

```tsx
const { register, handleSubmit, formState: { errors, isSubmitting } } =
  useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onTouched",
  });

<form onSubmit={handleSubmit(onSubmit)} noValidate aria-busy={isSubmitting}>
  <Label htmlFor="email">Email</Label>
  <Input id="email" aria-invalid={!!errors.email} {...register("email")} />
  {errors.email && (
    <p role="alert" className="text-destructive text-xs">
      {errors.email.message}
    </p>
  )}
</form>
```

### 5.3 Layout dashboard

```tsx
// app/section/layout.tsx
"use client";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { sectionNav } from "@/config/nav-sections";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      brand={{ name: "ShopConnect", tagline: "…" }}
      sections={sectionNav}
    >
      {children}
    </DashboardShell>
  );
}
```

### 5.4 Toasts

```tsx
import { toast } from "sonner";
toast.success("Boutique créée");
toast.error(parseApiError(e).message);
```

### 5.5 États standards à implémenter sur chaque page

Per CLAUDE.md §14 checklist :
- **Loading** : `<Skeleton />` grid.
- **Error** : `<Alert variant="destructive">` avec `AlertCircle`.
- **Empty** : bloc centré + icône + CTA.
- **Responsive** : tester mobile < 640 px, tablette 768 px, desktop ≥ 1024 px.

---

## 6. Commandes utiles

```bash
# Ajouter un nouveau composant shadcn
pnpm dlx shadcn@latest add <component>

# Type-check
pnpm typecheck   # ou : npx tsc --noEmit

# Lancer le dev
pnpm dev
```

---

_Dernière mise à jour : 2026-05-13 — après migration de `/seller` dashboard._
