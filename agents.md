# CLAUDE.md — ShopConnect UX

> Règles de travail UX pour Claude sur ShopConnect.  
> Complémentaire à `CLAUDE.md` (frontend). Priorité : **expérience utilisateur cohérente, accessible, et adaptée au marché UEMOA**.  
> <!-- Dernière vérification : 2025-05 -->

---

## ⚡ Quick Reference

```
Breakpoints    : mobile 375px · tablette 768px · desktop 1280px
Langue défaut  : Français (fr-SN)
Monnaie défaut : XOF (FCFA, 0 décimale)
Fuseau horaire : Africa/Dakar (UTC+0)
Cible WCAG     : 2.1 AA minimum
Palette primary: #2563eb (blue-600)
Radius cards   : 12px
Spacing base   : 4px (Tailwind × 1)
```

---

## 1. PRINCIPES UX FONDAMENTAUX

Ces principes ont priorité sur toute préférence esthétique.

### 1.1 Clarté avant tout

- **Chaque écran a un seul objectif principal.** Si un écran en a deux, c'est deux écrans.
- Les labels de bouton sont des **verbes d'action clairs** — jamais "OK", "Valider", "Confirmer" sans contexte.
- Le texte décrit l'action depuis la perspective de l'utilisateur, pas du système.

```
❌ "Soumettre"        →  ✅ "Ajouter au panier"
❌ "Confirmer"        →  ✅ "Confirmer ma commande"
❌ "Erreur 422"       →  ✅ "Cette adresse email est déjà utilisée"
❌ "Chargement..."    →  ✅ "Chargement de vos commandes..."
```

### 1.2 Feedback immédiat

Chaque action utilisateur reçoit un retour visible en moins de **100ms** (visuel) et une confirmation en moins de **1s** (données).

| Délai | Réponse attendue |
|---|---|
| < 100ms | Feedback visuel immédiat (hover, press state) |
| 100ms – 1s | Skeleton ou spinner inline |
| > 1s | Barre de progression ou message d'état |
| > 3s | Estimer le temps restant si possible |

### 1.3 Prévenir l'erreur plutôt que la corriger

- Désactiver les actions impossibles (bouton "Commander" si panier vide) — **et expliquer pourquoi**.
- Valider les champs en temps réel dès que l'utilisateur quitte le champ (`onBlur`), pas uniquement à la soumission.
- Proposer des suggestions de correction (email mal formé → "Vouliez-vous dire @gmail.com ?").

### 1.4 Contexte UEMOA — Priorités marché

- **Connexions bas débit** : concevoir pour 3G en priorité. Images lazy-loadées, pas de vidéo autoplay, skeletons légers.
- **Mobile first** : 80%+ du trafic attendu sur mobile. Chaque écran se conçoit d'abord en 375px.
- **Confiance** : afficher les indicateurs de confiance (badge vendeur vérifié, avis, politique de retour) près des CTA d'achat.
- **XOF** : toujours afficher le montant en FCFA sans décimales. Jamais "0,00 FCFA".

---

## 2. CE QUE CLAUDE NE FAIT JAMAIS EN UX

```
❌ Placer un CTA primaire sans état de chargement ni feedback de succès
❌ Afficher un message d'erreur technique brut à l'utilisateur (stack trace, code HTTP)
❌ Utiliser un placeholder comme substitut à un label (le placeholder disparaît à la saisie)
❌ Créer un formulaire sans état vide, état d'erreur et état de succès
❌ Concevoir un flux sans état vide (liste vide, zéro résultat, premier usage)
❌ Désactiver un bouton sans expliquer pourquoi à l'utilisateur
❌ Utiliser la couleur seule pour transmettre une information (daltonisme)
❌ Ouvrir un lien externe sans avertir l'utilisateur (aria-label ou icône)
❌ Utiliser des modales pour des flux de plus de 2 étapes
❌ Masquer des informations critiques derrière des tooltips sur mobile (pas de hover)
```

---

## 3. SYSTÈME DE DESIGN — TOKENS

### 3.1 Couleurs et signification sémantique

```
primary   #2563eb   Actions principales, liens, focus ring
success   #059669   Confirmation, stock disponible, prix B2B
warning   #d97706   Stock faible, délai, information importante
danger    #dc2626   Erreur, prix soldé, suppression
neutral   #6b7280   Texte secondaire, bordures, placeholders
```

**Règle** : ne jamais utiliser une couleur sémantique hors de son contexte (ex: rouge uniquement pour les erreurs et promotions, jamais pour la décoration).

### 3.2 Typographie

```
Titre page    : 28px / font-bold  / tracking-tight
Titre section : 20px / font-semibold
Corps         : 16px / font-normal / leading-relaxed
Secondaire    : 14px / font-normal / text-gray-500
Caption       : 12px / font-normal — jamais sous 12px
Prix B2C      : 20px / font-bold   / text-gray-900
Prix B2B      : 16px / font-medium / text-emerald-700
Prix soldé    : 16px / line-through / text-gray-400
```

### 3.3 Espacement et layout

- **Padding interne card** : 16px (mobile) · 24px (desktop)
- **Gap entre cards** : 12px (mobile) · 20px (desktop)
- **Marges de section** : 32px (mobile) · 64px (desktop)
- **Largeur max contenu** : 1280px, centré
- **Touch targets** : minimum 44×44px — jamais en dessous

### 3.4 États des composants interactifs

Chaque composant interactif doit avoir ces 6 états définis :

```
default   → Apparence au repos
hover     → Survol (desktop uniquement)
focus     → Focus clavier (ring visible)
active    → Clic / press en cours
disabled  → Non disponible + raison accessible
loading   → Action en cours (skeleton ou spinner)
```

---

## 4. PATTERNS UX PAR CONTEXTE

### 4.1 Fiche produit

**Éléments obligatoires (above the fold sur mobile) :**
1. Image principale (ou carousel)
2. Nom du produit
3. Prix B2C (et B2B si connecté en tant que vendeur)
4. Disponibilité (En stock / Stock faible / Épuisé)
5. CTA principal "Ajouter au panier"

**Règles :**
- Le CTA "Ajouter au panier" est toujours visible — sticky bottom bar sur mobile si la page est longue.
- Badge "Stock faible" si quantité ≤ 5.
- Afficher le délai de livraison estimé près du CTA, pas uniquement dans les détails.

```tsx
// ✅ CTA sticky mobile
<div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t md:hidden">
  <AddToCartButton product={product} />
</div>
```

### 4.2 Panier et checkout

**Principe** : réduire la friction à chaque étape. Chaque champ inutile = perte de conversion.

- **Résumé de commande toujours visible** — sidebar desktop, section collapsible mobile.
- **Indicateur d'étapes** (1. Livraison → 2. Paiement → 3. Confirmation) avec étape courante mise en avant.
- **Pré-remplir** les informations connues (adresse sauvegardée, nom du profil).
- **Jamais de compte obligatoire** pour finaliser un achat (checkout invité disponible).

```
Flux checkout ShopConnect :
Panier → Livraison → Paiement → Confirmation
         ↓ Si non connecté : option "Continuer sans compte"
```

### 4.3 Recherche et filtres

- La recherche affiche des résultats **en temps réel** (debounce 300ms).
- Les filtres actifs sont visibles sous la barre de recherche (chips supprimables).
- "Aucun résultat" doit proposer une alternative : suggestion orthographique, élargir les filtres, catégories proches.

```tsx
// ✅ État zéro résultat
<EmptyState
  title="Aucun produit trouvé"
  description={`Aucun résultat pour "${query}". Essayez avec moins de filtres.`}
  action={{ label: 'Effacer les filtres', onClick: clearFilters }}
/>
```

### 4.4 Dashboard vendeur

- Les métriques clés (ventes du jour, commandes en attente) sont **above the fold**.
- Les actions urgentes (commandes à traiter) ont une **badge rouge** avec compte.
- Pas de tableau de données sans pagination ou infinite scroll — jamais charger > 50 lignes.

### 4.5 États vides (Empty States)

Chaque liste ou espace de contenu **doit** avoir un état vide défini :

```tsx
// ✅ Pattern obligatoire pour les empty states
interface EmptyStateProps {
  title: string;           // "Votre panier est vide"
  description?: string;    // Contexte et invitation à agir
  icon?: ReactNode;        // Illustration légère (SVG, pas d'image lourde)
  action?: {
    label: string;         // Verbe d'action
    onClick: () => void;
  };
}
```

| Contexte | Titre | Action |
|---|---|---|
| Panier vide | "Votre panier est vide" | "Découvrir les produits" |
| Aucune commande | "Pas encore de commandes" | "Commencer vos achats" |
| Aucun produit vendeur | "Ajoutez votre premier produit" | "Créer un produit" |
| Recherche sans résultat | "Aucun résultat pour…" | "Effacer les filtres" |

---

## 5. GESTION DES ERREURS CÔTÉ UX

### 5.1 Messages d'erreur

Les messages d'erreur sont **humains, précis et actionnables**.

```
❌ "Une erreur est survenue."
✅ "Impossible de charger vos commandes. Vérifiez votre connexion et réessayez."

❌ "Champ invalide."
✅ "L'email doit contenir un @ suivi d'un domaine (ex: nom@gmail.com)."

❌ "Erreur 500."
✅ "Quelque chose s'est mal passé de notre côté. Nous travaillons à résoudre le problème."
```

### 5.2 Hiérarchie des erreurs

| Type | Composant | Comportement |
|---|---|---|
| Erreur de champ | Texte rouge sous l'input | Apparaît onBlur ou à la soumission |
| Erreur de formulaire | Banner en haut du formulaire | Liste les champs concernés |
| Erreur d'action (API) | Toast (warning) | Auto-dismiss 5s, action "Réessayer" |
| Erreur critique (session expirée) | Modal bloquante | Redirection login |
| Erreur de page (404, 500) | Page dédiée | Lien retour + suggestions |

### 5.3 Toasts

```tsx
// Durées par type
toast.success('Produit ajouté au panier', { duration: 3000 });
toast.error('Impossible de supprimer ce produit', { duration: 5000 });
toast.warning('Stock faible — plus que 2 disponibles', { duration: 4000 });

// ✅ Toujours : position bottom-center sur mobile, top-right sur desktop
// ✅ Maximum 3 toasts simultanés — empiler les suivants
// ❌ Jamais de toast pour des erreurs de validation de formulaire
```

---

## 6. FORMULAIRES — RÈGLES UX

- **Label au-dessus du champ** — jamais à gauche sur mobile, jamais placeholder seul.
- **Ordre logique** : prénom → nom · email → mot de passe · ville → pays.
- **Champs optionnels** marqués "(optionnel)", pas les champs obligatoires (ils sont la norme).
- **Validation progressive** : valider onBlur (pas onChange pour éviter les erreurs prématurées).
- **Bouton de soumission** : désactivé pendant l'envoi + spinner inline dans le bouton.
- **Succès** : redirection ou message contextuel — jamais laisser l'utilisateur sur le formulaire soumis.

```tsx
// ✅ Input avec tous ses états
<div className="flex flex-col gap-1">
  <label htmlFor="email" className="text-sm font-medium text-gray-700">
    Adresse email
  </label>
  <input
    id="email"
    type="email"
    placeholder="vous@exemple.com"
    aria-invalid={!!errors.email}
    aria-describedby={errors.email ? 'email-error' : undefined}
    className={cn(
      'rounded-md border px-3 py-2 text-sm transition-colors',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
      errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
    )}
  />
  {errors.email && (
    <p id="email-error" role="alert" className="text-sm text-red-600">
      {errors.email.message}
    </p>
  )}
</div>
```

---

## 7. NAVIGATION ET ARCHITECTURE DE L'INFORMATION

### 7.1 Navigation principale

- **Mobile** : Bottom navigation bar (max 5 items) · icône + label court.
- **Desktop** : Header horizontal avec mega-menu pour les catégories.
- L'item actif est toujours mis en évidence visuellement **et** via `aria-current="page"`.

```
Bottom nav mobile (ordre priorité) :
Accueil · Recherche · Panier [badge] · Commandes · Profil
```

### 7.2 Fil d'Ariane (Breadcrumb)

Obligatoire sur toutes les pages de profondeur ≥ 2 (produit, catégorie, commande…).

```tsx
// ✅ Breadcrumb avec données structurées JSON-LD
<nav aria-label="Fil d'Ariane">
  <ol className="flex gap-2 text-sm text-gray-500">
    <li><a href="/">Accueil</a></li>
    <li aria-hidden="true">/</li>
    <li><a href="/categories/boubous">Boubous</a></li>
    <li aria-hidden="true">/</li>
    <li aria-current="page">Boubou basin riche bleu</li>
  </ol>
</nav>
```

### 7.3 Back navigation

Sur mobile, chaque vue secondaire (détail produit, confirmation, formulaire) a un bouton retour explicite — ne pas se fier uniquement au bouton natif du navigateur.

---

## 8. IMAGES ET MÉDIAS

- **Ratio produit** : 1:1 (carré) — standardisé dans toute l'app.
- **Placeholder blur** systématique pendant le chargement (pas de LQIP personnalisé — utiliser `blurDataURL` Next.js).
- **Alt text** : descriptif et contextuel, pas juste le nom du produit.

```tsx
// ❌ Alt générique
alt="Produit"
alt={product.name}

// ✅ Alt contextuel
alt={`Photo principale du ${product.name} — vue de face`}
alt={`${vendor.name}, vendeur vérifié ShopConnect`}
```

- **Carousel produit** : swipeable sur mobile, dots de navigation, pas d'autoplay.
- **Images vendeur** : format carré, lazy-loaded, fallback avatar si absent.

---

## 9. RESPONSIVE — RÈGLES SPÉCIFIQUES

### Touch targets

```
Minimum absolu : 44 × 44px
Recommandé     : 48 × 48px
Espacement min entre deux targets : 8px
```

```tsx
// ✅ Bouton icon accessible sur mobile
<button
  aria-label="Supprimer cet article"
  className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-gray-100"
>
  <TrashIcon className="h-5 w-5" aria-hidden="true" />
</button>
```

### Composants adaptés par breakpoint

| Composant | Mobile | Desktop |
|---|---|---|
| Navigation | Bottom nav | Header horizontal |
| Filtres | Sheet (bottom drawer) | Sidebar fixe |
| Résumé commande | Collapsible accordion | Sidebar sticky |
| Tableau de données | Cards empilées | Tableau classique |
| Formulaire multi-étapes | Plein écran par étape | Stepper latéral |
| Modale | Bottom sheet | Dialogue centré |

---

## 10. ANIMATIONS ET TRANSITIONS

- **Durées** : actions rapides 150ms · transitions de page 250ms · modales 300ms.
- **Easing** : `ease-out` pour les entrées · `ease-in` pour les sorties · `ease-in-out` pour les éléments persistants.
- **Respecter `prefers-reduced-motion`** : désactiver les animations si l'utilisateur le demande.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

- **Skeleton loaders** préférés aux spinners pour les listes et cards (moins anxiogènes).
- **Skeleton** : même layout que le contenu réel — éviter les rectangles génériques.

---

## 11. PROBLÈMES UX COURANTS ET SOLUTIONS

### "Le bouton est cliquable mais rien ne se passe"

→ L'état `isLoading` n'est pas géré. Ajouter spinner inline + `disabled` pendant l'appel API.

### "L'utilisateur ne voit pas le message d'erreur"

→ Le message est en bas de formulaire mais l'utilisateur est scrollé en haut. Scroller automatiquement vers le premier champ en erreur après soumission.

```typescript
// ✅ Focus sur le premier champ en erreur
const firstErrorField = Object.keys(errors)[0];
if (firstErrorField) {
  document.getElementById(firstErrorField)?.focus();
}
```

### "Le panier semble vide après ajout"

→ Le badge du panier n'est pas synchronisé avec le store Zustand. Vérifier que `syncFromAPI` est appelé après chaque mutation panier.

### "Les filtres sont perdus au rechargement"

→ Persister les filtres actifs dans les query params URL (`?category=boubous&sort=newest`), pas dans l'état local.

---

## 12. CHECKLIST UX AVANT MERGE

### Contenu et clarté
- [ ] Tous les boutons ont des labels d'action clairs (verbe + contexte).
- [ ] Aucun message d'erreur technique exposé à l'utilisateur.
- [ ] Les états vides sont définis et implémentés.

### Feedback et états
- [ ] États de chargement visibles pour chaque action asynchrone.
- [ ] États d'erreur avec message humain et action de récupération.
- [ ] États de succès confirmés (toast, redirect, ou message inline).

### Responsive
- [ ] Conçu et testé en 375px en premier.
- [ ] Touch targets ≥ 44×44px sur tous les éléments interactifs.
- [ ] Aucun tooltip utilisé seul pour des infos critiques (invisible sur mobile).

### Accessibilité
- [ ] Navigation clavier complète et logique.
- [ ] Contraste vérifié pour tous les textes.
- [ ] `aria-live` sur les zones mises à jour dynamiquement.
- [ ] `aria-invalid` + `aria-describedby` sur les champs en erreur.

### Performance perçue
- [ ] Skeleton affiché pendant les chargements de listes/cards.
- [ ] Images lazy-loadées sauf above-the-fold.
- [ ] Conçu pour une connexion 3G (pas de ressources bloquantes).

---

## 13. DÉCISIONS UX (ADRs)

### ADR-UX-001 : Mobile-first strict

**Date :** 2024-01 · **Statut :** Accepté  
**Décision :** Chaque écran est conçu en 375px avant d'être adapté en desktop.  
**Conséquence :** Les composants desktop sont des adaptations des composants mobile, jamais l'inverse.

### ADR-UX-002 : Checkout sans compte obligatoire

**Date :** 2024-02 · **Statut :** Accepté  
**Contexte :** La création de compte obligatoire au checkout est la première cause d'abandon.  
**Décision :** Checkout invité disponible. Proposition de créer un compte uniquement sur la page de confirmation.

### ADR-UX-003 : Skeletons plutôt que spinners

**Date :** 2024-03 · **Statut :** Accepté  
**Contexte :** Les spinners augmentent la perception d'attente.  
**Décision :** Skeleton loaders pour toutes les listes, cards et sections. Spinner uniquement pour les actions en bouton (submit, delete).

---

## 14. MISE À JOUR DE CE FICHIER

Mettre à jour quand :

- [ ] Ajout d'un nouveau parcours utilisateur.
- [ ] Changement du design system (couleurs, typographie, spacing).
- [ ] Découverte d'un pattern UX récurrent à documenter.
- [ ] Retour utilisateur révélant un problème systémique.
- [ ] Ajout d'un nouveau type de composant (ex: wizard, data table).

---

---

## 15. MICROCOPY — ÉCRITURE INTERFACE

La microcopy est le texte de l'interface : labels, placeholders, messages d'erreur, confirmations, tooltips. Elle est aussi importante que le code.

### 15.1 Principes de rédaction

- **Voix active** : "Ajoutez votre adresse" et non "L'adresse doit être renseignée".
- **Tutoiement** : ShopConnect tutoie l'utilisateur sur toute l'app — jamais de mélange.
- **Concision** : chaque mot compte. Supprimer "veuillez", "s'il vous plaît", "merci de".
- **Spécificité** : "Ajouter une adresse de livraison" plutôt que "Ajouter une adresse".

### 15.2 Formulations par contexte

**Boutons d'action :**
```
✅ "Ajouter au panier"          ❌ "OK"
✅ "Passer la commande"         ❌ "Confirmer"
✅ "Enregistrer les modifications" ❌ "Sauvegarder"
✅ "Supprimer ce produit"       ❌ "Supprimer"
✅ "Réessayer"                  ❌ "Actualiser"
✅ "Continuer vers le paiement" ❌ "Suivant"
```

**Placeholders (complètent le label, jamais le remplacent) :**
```
Label  : "Numéro de téléphone"
Placeholder : "77 123 45 67"

Label  : "Prix"
Placeholder : "ex: 15 000"  (jamais "FCFA" — c'est dans le label)
```

**Modales de confirmation destructive :**
```tsx
// ✅ Modale avec contexte clair
<Dialog>
  <DialogTitle>Supprimer ce produit ?</DialogTitle>
  <DialogDescription>
    "Boubou basin riche bleu" sera définitivement supprimé.
    Cette action est irréversible.
  </DialogDescription>
  <DialogFooter>
    <Button variant="secondary">Annuler</Button>
    <Button variant="danger">Supprimer le produit</Button>  {/* Répéter l'action dans le bouton */}
  </DialogFooter>
</Dialog>
```

**Messages de succès :**
```
✅ "Produit ajouté au panier"             (concis, factuel)
✅ "Commande #SC-2024-0042 confirmée"     (avec référence)
✅ "Mot de passe modifié"                 (pas de "avec succès" — le succès est implicite)
❌ "Votre opération a été effectuée avec succès."
```

**Messages d'état vide — first-time vs returning :**
```
Premier usage vendeur :
  "Bienvenue sur ShopConnect ! Ajoutez votre premier produit pour commencer à vendre."
  → CTA : "Créer mon premier produit"

Usage récurrent — aucune commande ce mois :
  "Aucune commande en juillet."
  → Pas de CTA inutile si l'état est normal
```

### 15.3 Numéros et formats locaux

```typescript
// Téléphone Sénégal : 7x xxx xx xx (9 chiffres)
// ✅ Formater à l'affichage, stocker sans espaces
function formatPhoneSN(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4');
}

// Adresse : pas de code postal standardisé en UEMOA — champ optionnel
// Quartier → Ville → Pays (pas Rue → CP → Ville)
```

---

## 16. PAIEMENT — PATTERNS UX MOBILE MONEY

Le paiement est le moment le plus critique du parcours. La moindre friction cause un abandon.

### 16.1 Méthodes de paiement supportées

```
Wave          → Paiement immédiat par lien ou QR code
Orange Money  → Code USSD ou app
Free Money    → Code USSD ou app
Carte bancaire → Via Stripe (international)
```

**Ordre d'affichage** : toujours mettre Wave et Orange Money en premier sur le marché sénégalais — ce sont les méthodes les plus utilisées.

### 16.2 Flux Wave (méthode prioritaire)

```
1. L'utilisateur sélectionne "Wave"
2. Afficher immédiatement le numéro de téléphone pré-rempli depuis le profil
3. Bouton "Payer X FCFA avec Wave"
4. → Redirection vers l'app Wave (deep link) ou affichage QR code
5. Écran d'attente avec timer (Wave confirme en ~10s)
6. ✅ Succès : page confirmation commande
   ❌ Timeout (>30s) : proposer de réessayer ou changer de méthode
```

```tsx
// ✅ Écran d'attente paiement Wave
<div className="flex flex-col items-center gap-6 py-12">
  <WaveSpinner className="h-16 w-16 text-wave-blue" aria-hidden="true" />
  <p className="text-lg font-medium">En attente de confirmation Wave…</p>
  <p className="text-sm text-gray-500">
    Ouvre l'app Wave et confirme le paiement de{' '}
    <strong>{formatPrice(order.total)}</strong>
  </p>
  <CountdownTimer seconds={30} onExpire={handleTimeout} />
  <button onClick={handleCancel} className="text-sm text-gray-400 underline">
    Annuler et changer de méthode
  </button>
</div>
```

### 16.3 Règles UX paiement

```
❌ Jamais demander le code PIN Wave/Orange dans l'app — c'est fait dans leur app native
❌ Jamais afficher "Paiement en cours" sans timer ni possibilité d'annuler
❌ Jamais rediriger vers la home après un échec — garder l'utilisateur dans le checkout
✅ Afficher le montant exact en FCFA sur l'écran de paiement (pas seulement dans le résumé)
✅ Mémoriser la dernière méthode de paiement utilisée (localStorage partiel, jamais les données de carte)
✅ Page de confirmation avec numéro de commande cliquable → détail commande
```

### 16.4 Page de confirmation — éléments obligatoires

```tsx
// Ordre des éléments sur la page de confirmation
1. Icône succès (checkmark animé)
2. "Commande confirmée !" (h1)
3. Numéro de commande (copiable au tap)
4. Récapitulatif : articles, total, adresse de livraison
5. Délai de livraison estimé
6. CTA primaire : "Suivre ma commande"
7. CTA secondaire : "Continuer mes achats"
8. Proposition de créer un compte (si invité) — pas une modale, un bloc discret
```

---

## 17. ONBOARDING ET PREMIER USAGE

### 17.1 Inscription acheteur

**Champs strictement nécessaires à l'inscription :**
```
Prénom · Email · Mot de passe
```
Tout le reste (téléphone, adresse) est collecté **au moment où c'est nécessaire** (premier achat), pas à l'inscription.

```tsx
// ✅ Inscription progressive — ne demander que l'essentiel
// Étape 1 : Email + mot de passe (inscription)
// Étape 2 : Téléphone (au checkout, pré-rempli si Wave détecté)
// Étape 3 : Adresse (au checkout, pour la livraison)
```

### 17.2 Onboarding vendeur

Le vendeur doit compléter son profil avant de pouvoir publier. Afficher la progression clairement.

```tsx
// ✅ Stepper onboarding vendeur
const steps = [
  { id: 'info',    label: 'Informations boutique', required: true },
  { id: 'legal',   label: 'Documents légaux',       required: true },
  { id: 'bank',    label: 'Compte de paiement',     required: true },
  { id: 'product', label: 'Premier produit',         required: false },
];

// Afficher le % de complétion dans le dashboard jusqu'à 100%
// Badge "Profil incomplet" sur les produits en draft tant que le profil est incomplet
```

**Règles onboarding vendeur :**
- Permettre de sauvegarder et reprendre plus tard — jamais forcer à tout faire en une session.
- Chaque étape explique **pourquoi** l'information est demandée.
- Documents légaux : drag & drop + preview immédiat du fichier uploadé.

### 17.3 Tooltips contextuels (onboarding uniquement)

Les tooltips d'aide sont affichés **une seule fois** au premier usage d'une fonctionnalité. Ils sont stockés dans `localStorage` pour ne pas se répéter.

```typescript
// lib/hooks/useOnboardingTip.ts
export function useOnboardingTip(key: string) {
  const [seen, setSeen] = useState(() =>
    localStorage.getItem(`tip:${key}`) === 'true'
  );
  const dismiss = () => {
    localStorage.setItem(`tip:${key}`, 'true');
    setSeen(true);
  };
  return { isVisible: !seen, dismiss };
}
```

---

## 18. INDICATEURS DE CONFIANCE

La confiance est un facteur d'achat critique sur un marketplace. Ces éléments sont **non négociables** sur les pages produit et checkout.

### 18.1 Page produit — badges obligatoires

```tsx
// Près du CTA "Ajouter au panier"
<TrustBadges>
  {vendor.isVerified && (
    <Badge icon={<ShieldCheck />} label="Vendeur vérifié ShopConnect" variant="success" />
  )}
  {product.returnPolicy === 'ACCEPTED' && (
    <Badge icon={<RotateCcw />} label="Retour sous 7 jours" variant="neutral" />
  )}
  {product.deliveryDays && (
    <Badge icon={<Truck />} label={`Livraison en ${product.deliveryDays}j`} variant="neutral" />
  )}
</TrustBadges>
```

### 18.2 Avis et évaluations

- Afficher la note moyenne + nombre d'avis **sur la card produit** (pas seulement sur la fiche).
- Les avis vides ne bloquent pas l'affichage — remplacer par "Soyez le premier à laisser un avis".
- Jamais afficher une note sans le nombre d'avis (`★ 4.5` → `★ 4.5 (23 avis)`).

```tsx
// ✅ Note accessible
<div aria-label={`Note : ${rating} sur 5 — ${reviewCount} avis`}>
  <StarRating value={rating} aria-hidden="true" />
  <span className="text-sm text-gray-500">({reviewCount})</span>
</div>
```

### 18.3 Page checkout — réassurance

Afficher dans le footer du résumé de commande (sidebar desktop / bas de page mobile) :
- 🔒 Paiement sécurisé
- ↩ Politique de retour (lien)
- 📞 Aide (lien vers support)

---

## 19. DARK MODE

ShopConnect supporte le dark mode via la classe `.dark` sur `<html>` (Tailwind dark mode: `class`).

### 19.1 Règles d'implémentation

```tsx
// ✅ Toujours spécifier les deux modes
className="bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100"

// ✅ Bordures
className="border-gray-200 dark:border-gray-700"

// ✅ Cards
className="bg-white shadow-sm dark:bg-gray-800"

// ❌ Jamais de couleur hardcodée sans variante dark
className="bg-white"  // Oublier dark:bg-gray-900 = bug visuel
```

### 19.2 Images et médias en dark mode

- Les images produit ne changent pas (photos réelles).
- Les SVG d'illustration et les icônes doivent s'adapter :

```tsx
// ✅ SVG adaptatif
<svg className="text-gray-900 dark:text-white" fill="currentColor" ...>

// ✅ Logo adaptatif (deux versions)
<Image
  src={isDark ? '/logo-white.svg' : '/logo-dark.svg'}
  alt="ShopConnect"
/>
```

### 19.3 Persistance du thème

```typescript
// lib/hooks/useTheme.ts
export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(() =>
    (localStorage.getItem('theme') as 'light' | 'dark' | 'system') ?? 'system'
  );

  useEffect(() => {
    const root = document.documentElement;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
    root.classList.toggle('dark', isDark);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return { theme, setTheme };
}
```

---

## 20. COMPOSANTS UI — RÈGLES SPÉCIFIQUES

### 20.1 DataTable (tableau de données)

Utilisé dans les espaces vendeur et admin.

```tsx
// Colonnes obligatoires dans un tableau de commandes
const columns: ColumnDef<OrderDTO>[] = [
  { id: 'select',   header: <Checkbox />, cell: <Checkbox /> },  // Sélection multiple
  { accessorKey: 'reference', header: 'Commande' },
  { accessorKey: 'createdAt',  header: 'Date', cell: formatDate },
  { accessorKey: 'status',     header: 'Statut', cell: <OrderStatusBadge /> },
  { accessorKey: 'total',      header: 'Montant', cell: formatPrice },
  { id: 'actions',  header: '', cell: <OrderActions /> },
];

// ✅ Règles DataTable
// - Tri par colonne cliquable (icône ↕ / ↑ / ↓ selon l'état)
// - Pagination : 10 / 25 / 50 lignes par page — défaut 25
// - État de chargement : skeleton de 5 lignes (hauteur identique aux vraies lignes)
// - État vide : centré, avec illustration et CTA contextuel
// - Actions en ligne : kebab menu (3 points) — jamais de boutons texte multiples par ligne
```

### 20.2 Bottom Sheet (mobile)

Remplace les modales et les sidebars sur mobile.

```tsx
// ✅ Utiliser pour : filtres, partage, options, confirmation légère
// ❌ Ne pas utiliser pour : formulaires longs (> 4 champs), flux multi-étapes

<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Filtrer</Button>
  </SheetTrigger>
  <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
    <SheetHandle />  {/* Barre de drag visible */}
    <SheetHeader>
      <SheetTitle>Filtres</SheetTitle>
    </SheetHeader>
    <FilterForm />
    <SheetFooter className="sticky bottom-0 bg-white pt-4 border-t">
      <Button onClick={clearFilters} variant="outline">Réinitialiser</Button>
      <Button onClick={applyFilters}>Appliquer</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

### 20.3 Infinite Scroll vs Pagination

| Contexte | Pattern recommandé | Raison |
|---|---|---|
| Catalogue produits (shop) | Infinite scroll | Navigation fluide, discovery |
| Liste commandes (buyer) | Pagination | L'utilisateur cherche une commande précise |
| Produits vendeur | Pagination | Gestion, pas de discovery |
| Tableau admin | Pagination | Contrôle précis des données |
| Recherche | "Charger plus" (button) | SEO + accessibilité |

```tsx
// ✅ "Charger plus" — meilleur compromis UX/SEO
<div>
  <ProductGrid products={products} />
  {hasNextPage && (
    <div className="mt-8 flex justify-center">
      <Button
        variant="outline"
        onClick={fetchNextPage}
        isLoading={isFetchingNextPage}
      >
        {isFetchingNextPage ? 'Chargement…' : `Voir plus de produits (${remainingCount})`}
      </Button>
    </div>
  )}
</div>
```

### 20.4 Badges et statuts

**Catalogue de statuts ShopConnect :**

```tsx
// Statut produit
const productStatusConfig = {
  DRAFT:          { label: 'Brouillon',       variant: 'neutral' },
  PENDING_REVIEW: { label: 'En attente',       variant: 'warning' },
  PUBLISHED:      { label: 'Publié',           variant: 'success' },
  REJECTED:       { label: 'Refusé',           variant: 'danger'  },
  ARCHIVED:       { label: 'Archivé',          variant: 'neutral' },
} as const;

// Statut commande
const orderStatusConfig = {
  PENDING:    { label: 'En attente de paiement', variant: 'warning' },
  PAID:       { label: 'Payée',                  variant: 'success' },
  PROCESSING: { label: 'En préparation',         variant: 'info'    },
  SHIPPED:    { label: 'Expédiée',               variant: 'info'    },
  DELIVERED:  { label: 'Livrée',                 variant: 'success' },
  CANCELLED:  { label: 'Annulée',                variant: 'danger'  },
  REFUNDED:   { label: 'Remboursée',             variant: 'neutral' },
} as const;
```

**Règle** : les labels de statut sont **toujours les mêmes** dans toute l'app — ne jamais créer des libellés différents selon l'espace (acheteur, vendeur, admin).

### 20.5 Notifications in-app

```tsx
// Cloche de notification dans le header
// Badge rouge : nombre non lu (max affiché : "9+")
// Panel : dernières 20 notifications, groupées par date

// Types de notifications et icônes associées
const notifTypes = {
  ORDER_PLACED:    { icon: <ShoppingBag />,  color: 'blue'   },
  ORDER_SHIPPED:   { icon: <Truck />,        color: 'blue'   },
  ORDER_DELIVERED: { icon: <CheckCircle />,  color: 'green'  },
  NEW_REVIEW:      { icon: <Star />,         color: 'yellow' },
  LOW_STOCK:       { icon: <AlertTriangle />, color: 'orange' },
  PAYOUT_DONE:     { icon: <Banknote />,     color: 'green'  },
};

// ✅ Marquer comme lu au clic — pas au hover
// ✅ "Tout marquer comme lu" en haut du panel
// ✅ Lien direct vers la ressource concernée (commande, produit…)
```

---

## 21. SEO ET MÉTADONNÉES

Le SEO est une responsabilité UX autant que technique — les titres et descriptions sont du microcopy.

### 21.1 Titres de pages

```typescript
// Pattern : [Contenu spécifique] — ShopConnect
// Longueur cible : 50-60 caractères

"Boubou basin riche bleu — ShopConnect"           // Fiche produit
"Boubous traditionnels — ShopConnect"              // Catégorie
"Résultats pour \"basin\" (142) — ShopConnect"    // Recherche
"Mes commandes — ShopConnect"                      // Espace acheteur
"ShopConnect — Marketplace mode africaine"         // Accueil
```

### 21.2 Meta descriptions

```typescript
// Longueur cible : 120-155 caractères
// Inclure un appel à l'action implicite

// ✅ Fiche produit
`${product.name} disponible chez ${vendor.name}. ` +
`Livraison en ${product.deliveryDays}j. ` +
`${formatPrice(product.priceB2C)} · Paiement Wave et Orange Money acceptés.`

// ✅ Catégorie
`Découvrez ${totalProducts} ${category.name} de vendeurs vérifiés. ` +
`Livraison partout au Sénégal. Paiement mobile money accepté.`
```

### 21.3 Données structurées (JSON-LD)

Obligatoires sur :
- Fiche produit → `Product` schema
- Page vendeur → `LocalBusiness` schema
- Catégorie → `BreadcrumbList` schema

```tsx
// app/(shop)/products/[slug]/page.tsx
export default function ProductPage({ product }: Props) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    offers: {
      '@type': 'Offer',
      price: product.priceB2C,
      priceCurrency: 'XOF',
      availability: product.stock > 0
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetails product={product} />
    </>
  );
}
```

---

## 22. CONTEXTE UEMOA — PATTERNS SPÉCIFIQUES

### 22.1 Adresses de livraison

Il n'existe pas de système de codes postaux standardisés dans la zone UEMOA. Le formulaire d'adresse s'adapte :

```tsx
// ✅ Champs adresse adaptés marché sénégalais
<AddressForm>
  <Input label="Quartier / Zone" name="district" required />
  <Input label="Rue / Indication" name="street" placeholder="ex: Rue 10 Prolongée, face mosquée" />
  <Select label="Ville" name="city" options={SENEGAL_CITIES} required />
  <Input label="Code postal" name="postalCode" placeholder="(optionnel)" />
  <Input label="Téléphone de livraison" name="phone" type="tel" required
    hint="Le livreur vous contactera sur ce numéro" />
</AddressForm>
```

### 22.2 Formats de téléphone

```typescript
// Préfixes opérateurs Sénégal
const OPERATORS = {
  '77': 'Orange',
  '78': 'Orange',
  '76': 'Free',
  '70': 'Free',
  '75': 'Expresso',
  '33': 'Fixe',
};

// Afficher l'opérateur détecté en temps réel dans le formulaire
// → aide l'utilisateur à vérifier qu'il entre le bon numéro pour Wave/OM
```

### 22.3 Gestion des délais de livraison

```
Dakar intramuros : J+1 (afficher "Demain")
Banlieue Dakar   : J+2
Autres régions   : J+3 à J+5
Livraison express: Même jour si commandé avant 12h (afficher le countdown)
```

```tsx
// ✅ Délai dynamique et humain
function getDeliveryLabel(city: string, orderTime: Date): string {
  const days = getDeliveryDays(city);
  if (days === 1) return "Livraison demain";
  if (days === 0) {
    const hoursLeft = 12 - orderTime.getHours();
    return hoursLeft > 0
      ? `Livraison aujourd'hui si commandé dans ${hoursLeft}h`
      : "Livraison demain";
  }
  return `Livraison en ${days} jours`;
}
```

### 22.4 Langues et multilinguisme

- **Français** : langue principale de l'interface.
- **Wolof** : certains libellés clés peuvent être en wolof pour les acheteurs non francophones — géré via i18n.
- **Arabe** : support RTL partiel pour les vendeurs arabophones (Mauritanie, nord Sénégal).

```tsx
// RTL support
<html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>

// Tailwind RTL utilities
className="ms-4"   // margin-start (left en LTR, right en RTL)
className="ps-4"   // padding-start
className="text-start"  // text-align: start
```

---

## 23. PERFORMANCE PERÇUE — TECHNIQUES AVANCÉES

### 23.1 Optimistic UI

Pour les actions fréquentes (ajout au panier, like, follow), mettre à jour l'UI **avant** la réponse API.

```tsx
// ✅ Optimistic cart update avec SWR
async function addToCart(productId: string) {
  // 1. Mise à jour optimiste immédiate
  mutate(
    `/api/cart`,
    (current) => ({ ...current, itemCount: current.itemCount + 1 }),
    false  // false = ne pas revalider tout de suite
  );

  try {
    await cartApi.addItem(productId);
    mutate(`/api/cart`);  // Revalider après succès
  } catch {
    mutate(`/api/cart`);  // Revalider pour annuler l'optimistic update
    toast.error("Impossible d'ajouter au panier. Réessayez.");
  }
}
```

### 23.2 Prefetching des pages fréquentes

```tsx
// ✅ Prefetch au hover sur les liens produits (Next.js Link le fait automatiquement)
// Mais pour les pages critiques, précharger explicitement

import { useRouter } from 'next/navigation';

// Dans la bottom nav — prefetch les pages principales dès le montage
useEffect(() => {
  router.prefetch('/cart');
  router.prefetch('/orders');
}, []);
```

### 23.3 Images — stratégie de priorité

```tsx
// Above the fold : priority={true}
// Carousel : priority={true} uniquement pour la première image
// Cards grille : priority={false} + loading="lazy"
// Below the fold : loading="lazy" (Next.js Image par défaut)

// Tailles d'images selon le contexte
const imageSizes = {
  productCard:   '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px',
  productHero:   '(max-width: 768px) 100vw, 50vw',
  vendorAvatar:  '64px',
  categoryBanner: '100vw',
};
```

### 23.4 Skeleton — templates par composant

```tsx
// ✅ Skeleton fidèle au contenu réel
function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square bg-gray-200 rounded-xl" />
      <div className="mt-3 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="h-5 bg-gray-200 rounded w-1/3 mt-1" />
      </div>
    </div>
  );
}
// Un Skeleton par composant complexe — ne pas utiliser un rectangle générique
```

---

## 24. PROBLÈMES UX COURANTS — SUITE

### "La recherche est lente et l'utilisateur re-tape"

→ Le debounce est trop long (> 400ms) ou absent. Fixer à 300ms. Afficher un spinner inline dans la barre de recherche pendant la requête.

### "L'utilisateur ne sait pas que la page a chargé"

→ Pas de scroll to top après navigation. Implémenter `scrollTo(0, 0)` dans le router ou via le composant `<ScrollRestoration />`.

### "Le toast disparaît avant que l'utilisateur le lise"

→ Durée trop courte. Régler success à 3s, erreur à 5s. Ajouter `pauseOnHover` pour permettre à l'utilisateur de lire.

### "Le formulaire d'adresse est perdu si l'utilisateur revient en arrière"

→ Persister les données de formulaire dans `sessionStorage` (données non sensibles) ou dans l'URL (étapes checkout via query params).

### "Les animations sont saccadées sur mobile bas de gamme"

→ Animations CSS uniquement sur `transform` et `opacity` — éviter `width`, `height`, `margin`. Ajouter `will-change: transform` sur les éléments animés fréquemment.

### "L'utilisateur clique deux fois sur Payer"

→ Désactiver le bouton après le premier clic + `isLoading: true`. Implémenter une protection côté API (idempotency key) en plus.

```tsx
// ✅ Protection double-clic paiement
const [isProcessing, setIsProcessing] = useState(false);

async function handlePayment() {
  if (isProcessing) return;  // Guard
  setIsProcessing(true);
  try {
    await processPayment(order);
  } finally {
    setIsProcessing(false);
  }
}
```

---

## 25. CHECKLIST UX COMPLÈTE — RÉCAPITULATIF

### Accessibilité (WCAG 2.1 AA)
- [ ] Skip link visible au focus en haut de chaque page.
- [ ] Navigation clavier : Tab · Enter · Escape · flèches dans les menus.
- [ ] Focus ring visible sur tous les éléments interactifs (`focus-visible:ring-2`).
- [ ] Contraste ≥ 4.5:1 texte normal · ≥ 3:1 texte large et icônes.
- [ ] Couleur jamais seule pour transmettre une information.
- [ ] `aria-live="polite"` sur les zones mises à jour dynamiquement.
- [ ] Toasts accessibles au lecteur d'écran (`role="status"` ou `role="alert"`).
- [ ] Images avec `alt` contextuel · icônes décoratives avec `aria-hidden="true"`.

### Performance perçue
- [ ] Skeleton affiché < 100ms après le déclenchement d'une requête.
- [ ] Optimistic UI sur les actions fréquentes (panier, like).
- [ ] Pas de layout shift (CLS) : dimensions d'image toujours spécifiées.
- [ ] Transitions de page < 300ms.
- [ ] Conçu pour 3G : pas de ressource bloquante > 50KB above the fold.

### Confiance et conversion
- [ ] Badges de confiance présents près de chaque CTA d'achat.
- [ ] Prix en FCFA sans décimales sur tous les écrans.
- [ ] Délai de livraison affiché près du CTA, pas seulement dans les détails.
- [ ] Page de confirmation avec numéro de commande copiable.
- [ ] Méthodes de paiement locales (Wave, Orange Money) en premier.

### Mobile (375px)
- [ ] Touch targets ≥ 44×44px sur tous les éléments interactifs.
- [ ] CTA principal sticky en bas sur les pages produit longues.
- [ ] Modales remplacées par des bottom sheets.
- [ ] Aucune information critique derrière un tooltip (pas de hover).
- [ ] Swipe natif sur les carousels.

### Microcopy
- [ ] Tous les boutons : verbe + contexte (pas "OK", "Valider", "Confirmer").
- [ ] Messages d'erreur humains et actionnables.
- [ ] États vides avec titre, description et CTA adaptés au contexte.
- [ ] Tutoiement cohérent sur toute l'app.

---

*À placer à la racine de `shopconnect-frontend/` aux côtés de `CLAUDE.md`.  
Importé dans `CLAUDE.md` via `@CLAUDE-ux.md` si le fichier principal devient trop long.*
