"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Store, AlertCircle, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { FormProgress } from "@/components/ui/form-progress";
import { vendorApi } from "@/lib/api/vendor.api";
import { parseApiError } from "@/lib/utils/error-handler";
import { createShopSchema, type CreateShopFormData } from "@/lib/validations/vendor";
import { useFormAutosave } from "@/lib/hooks/use-form-autosave";

export default function NewShopPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<CreateShopFormData>({
    resolver: zodResolver(createShopSchema),
    mode: "onChange",
    defaultValues: {
      theme: {
        primaryColor: "#6366f1",
        accentColor: "#ec4899",
        layout: "grid"
      }
    },
  });

  const formValues = watch();
  const { isSaving } = useFormAutosave({
    watch,
    onSave: () => { },
    storageKey: "shop-draft",
    debounceMs: 2000,
  });

  const totalFields = 5;
  const completedFields = [
    formValues.name,
    formValues.description,
    formValues.theme?.primaryColor,
    formValues.theme?.accentColor,
  ].filter(Boolean).length;

  const onSubmit = async (data: CreateShopFormData) => {
    setError("");
    setLoading(true);
    try {
      const res = await vendorApi.createShop({
        ...data,
        theme: data.theme ? {
          primaryColor: data.theme.primaryColor,
          accentColor: data.theme.accentColor,
          layout: data.theme.layout ?? "grid",
        } : undefined,
      });
      router.push(`/seller/shops/${res.data.id}`);
    } catch (err: unknown) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/seller/shops" />} nativeButton={false}>
          <ArrowLeft className="size-4" aria-hidden="true" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Nouvelle boutique</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Une boutique peut contenir plusieurs produits
          </p>
        </div>
      </div>

      <FormProgress
        totalFields={totalFields}
        completedFields={completedFields}
        requiredFields={3}
        className="mb-6"
      />

      {isSaving && (
        <div className="rounded-lg bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 mb-4 text-sm flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-blue-500 animate-pulse" />
          Sauvegarde automatique du brouillon...
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-destructive/10 text-destructive border border-destructive/20 p-3 mb-4 flex items-center gap-2 text-sm" role="alert">
          <AlertCircle className="size-4" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* General */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Store className="size-4 text-primary" aria-hidden="true" /> Identité de la boutique
          </h2>
          <div className="space-y-4">
            <FormField
              id="name"
              label="Nom"
              placeholder="Ex: Boutique Mode"
              icon={<Store className="size-4" />}
              error={errors.name?.message}
              isValid={!!formValues.name && !errors.name}
              showSuccess
              {...register("name")}
            />

            <div className="space-y-1.5">
              <label htmlFor="description" className="text-sm font-medium">Description</label>
              <textarea
                id="description"
                rows={4}
                placeholder="Présentez votre boutique en quelques mots..."
                aria-invalid={!!errors.description}
                className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive"
                {...register("description")}
              />
              {errors.description && <p role="alert" className="text-xs text-destructive">{errors.description.message}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                id="logo"
                label="Logo (URL)"
                type="url"
                placeholder="https://…"
                hint="Optionnel"
                error={errors.logo?.message}
                {...register("logo")}
              />
              <FormField
                id="banner"
                label="Bannière (URL)"
                type="url"
                placeholder="https://…"
                hint="Optionnel"
                error={errors.banner?.message}
                {...register("banner")}
              />
            </div>

            <FormField
              id="domain"
              label="Domaine personnalisé (optionnel)"
              placeholder="ma-boutique.com"
              hint="Optionnel"
              error={errors.domain?.message}
              {...register("domain")}
            />
          </div>
        </div>

        {/* Theme */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Palette className="size-4 text-accent" aria-hidden="true" /> Apparence
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="theme-primaryColor" className="text-sm font-medium">Couleur primaire</label>
              <input
                id="theme-primaryColor"
                type="color"
                className="h-12 w-full rounded-md border border-input bg-transparent p-1 shadow-sm transition-colors"
                {...register("theme.primaryColor")}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="theme-accentColor" className="text-sm font-medium">Couleur d&apos;accent</label>
              <input
                id="theme-accentColor"
                type="color"
                className="h-12 w-full rounded-md border border-input bg-transparent p-1 shadow-sm transition-colors"
                {...register("theme.accentColor")}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="theme-layout" className="text-sm font-medium">Mise en page</label>
              <select
                id="theme-layout"
                className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                {...register("theme.layout")}
              >
                <option value="grid">Grille</option>
                <option value="list">Liste</option>
                <option value="carousel">Carrousel</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="ghost" render={<Link href="/seller/shops" />} nativeButton={false}>Annuler</Button>
          <Button type="submit" disabled={loading}>
            {loading ? <span className="animate-spin inline-block size-4 border-2 border-current border-t-transparent rounded-full" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
            Créer la boutique
          </Button>
        </div>
      </form>
    </div>
  );
}
