# 🔧 Corrections Urgentes - Formulaires

## ✅ Déjà Corrigé

### Register Principal
- ✅ Ajouté `watch` et `formValues`
- ✅ Mode `onChange`
- ✅ Supprimé validation manuelle password
- ✅ Supprimé type casting `as unknown as User`
- ✅ Supprimé divs vides

## ❌ À Corriger Manuellement

### 1. Register Principal - Remplacer Input par FormField
```tsx
// Remplacer lignes 105-147 par:
<div className="grid grid-cols-2 gap-3">
  <FormField
    id="firstName"
    label="Prénom"
    icon={<User className="size-4" />}
    error={errors.firstName?.message}
    showSuccess
    isValid={!!formValues.firstName && !errors.firstName}
    {...register("firstName")}
  />
  <FormField
    id="lastName"
    label="Nom"
    icon={<User className="size-4" />}
    error={errors.lastName?.message}
    showSuccess
    isValid={!!formValues.lastName && !errors.lastName}
    {...register("lastName")}
  />
</div>

<FormField
  id="email"
  label="Email"
  type="email"
  icon={<Mail className="size-4" />}
  error={errors.email?.message}
  showSuccess
  isValid={!!formValues.email && !errors.email}
  {...register("email")}
/>

<FormField
  id="phone"
  label="Téléphone (optionnel)"
  type="tel"
  icon={<Phone className="size-4" />}
  error={errors.phone?.message}
  {...register("phone")}
/>

<PasswordInput
  id="password"
  label="Mot de passe"
  showStrengthMeter
  showRequirements
  value={formValues.password || ""}
  error={errors.password?.message}
  {...register("password")}
/>

<PasswordInput
  id="confirmPassword"
  label="Confirmer"
  value={formValues.confirmPassword || ""}
  error={errors.confirmPassword?.message}
  {...register("confirmPassword")}
/>
```

### 2. Supprimer imports inutilisés
```tsx
// Supprimer: Input, Label, Eye, EyeOff
```

## 📋 Autres Formulaires à Améliorer

1. **Register Vendor** - Ajouter FormField/PasswordInput
2. **Checkout Address** - Ajouter FormField
3. **Addresses New** - Ajouter FormField
4. **Returns New** - Ajouter FormField
5. **Forgot Password** - Ajouter FormField
6. **Reset Password** - Ajouter PasswordInput

## ✅ Conformité AGENTS.md

- ✅ Pas de type casting
- ✅ Mode onChange
- ✅ Validation Zod pure
- ✅ noValidate sur form
- ✅ aria-invalid
- ✅ role="alert"
