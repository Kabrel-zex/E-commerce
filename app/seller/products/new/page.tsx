"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { ArrowLeft, Upload, Plus, Save, Store, AlertCircle, Package, DollarSign, Tag } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { FormProgress } from "@/components/ui/form-progress";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { vendorApi } from "@/lib/api/vendor.api";
import { parseApiError } from "@/lib/utils/error-handler";
import { useAuthStore } from "@/stores/auth.store";
import { createProductSchema, type CreateProductFormData } from "@/lib/validations/product";
import { useFormAutosave } from "@/lib/hooks/use-form-autosave";

export default function NewProductPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const presetShopId = searchParams.get("shopId") ?? "";
  const { user } = useAuthStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { register, handleSubmit, watch, formState: { errors } } = useForm<CreateProductFormData>({
    resolver: zodResolver(createProductSchema),
    mode: "onChange",
    defaultValues: { shopId: presetShopId, currency: "XOF" as const },
  });

  const formValues = watch();
  const { isSaving } = useFormAutosave({
    watch,
    onSave: () => { },
    storageKey: `product-draft-${presetShopId}`,
    debounceMs: 2000,
  });

  const totalFields = 8;
  const completedFields = [
    formValues.title,
    formValues.shopId,
    formValues.price,
    formValues.description,
    formValues.categoryId,
    formValues.totalStock,
  ].filter(Boolean).length;

  const { data: shops, isLoading: shopsLoading } = useQuery({
    queryKey: ["vendor-shops"],
    queryFn: () => vendorApi.shops().then((r) => r.data),
  });

  const onSubmit = async (data: CreateProductFormData) => {
    setError("");
    setLoading(true);
    try {
      if (!user?.id) {
        setError("Utilisateur non authentifié");
        return;
      }
      await vendorApi.createProductJson({
        ...data,
        vendorId: user.id,
        tags: data.tags || [],
      });
      router.push(`/seller/products?shopId=${data.shopId}`);
    } catch (err: unknown) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/seller/products" />} nativeButton={false}>
          <ArrowLeft className="size-4" aria-hidden="true" />
        </Button>
        <h1 className="text-2xl font-bold">Nouveau produit</h1>
      </div>

      <FormProgress
        totalFields={totalFields}
        completedFields={completedFields}
        requiredFields={6}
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
        {/* Shop selector */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Store className="size-4 text-primary" aria-hidden="true" /> Boutique
          </h2>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="shopId" className="text-sm font-medium">Boutique destinataire</label>
              <span className="text-xs text-muted-foreground">Une boutique possède plusieurs produits</span>
            </div>
            <select
              id="shopId"
              aria-invalid={!!errors.shopId}
              className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive"
              disabled={shopsLoading}
              {...register("shopId")}
            >
              <option value="">— Choisir une boutique —</option>
              {(shops ?? []).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.productCount} produit{s.productCount > 1 ? "s" : ""})
                </option>
              ))}
            </select>
            {errors.shopId && <p role="alert" className="text-xs text-destructive">{errors.shopId.message}</p>}
            {(shops ?? []).length === 0 && !shopsLoading && (
              <p className="text-xs text-warning mt-2">
                Vous n&apos;avez pas encore de boutique.{" "}
                <Link href="/seller/shops/new" className="underline text-primary">Créer une boutique</Link>
              </p>
            )}
          </div>
        </div>

        {/* Basic info */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-4">Informations générales</h2>
          <div className="space-y-4">
            <FormField
              id="title"
              label="Nom du produit"
              placeholder="Ex: T-shirt coton bio"
              icon={<Package className="size-4" />}
              error={errors.title?.message}
              isValid={!!formValues.title && !errors.title}
              showSuccess
              {...register("title")}
            />
            <div className="space-y-1.5">
              <label htmlFor="description" className="text-sm font-medium">Description</label>
              <textarea
                id="description"
                rows={5}
                placeholder="Décrivez votre produit en détail..."
                aria-invalid={!!errors.description}
                className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive"
                {...register("description")}
              />
              {errors.description && <p role="alert" className="text-xs text-destructive">{errors.description.message}</p>}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="categoryId" className="text-sm font-medium">Catégorie</label>
              <select
                id="categoryId"
                aria-invalid={!!errors.categoryId}
                className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive"
                {...register("categoryId")}
              >
                <option value="">Sélectionner une catégorie</option>
                <option value="electronics">Électronique</option>
                <option value="fashion">Mode & Vêtements</option>
                <option value="home">Maison & Jardin</option>
                <option value="sports">Sports</option>
                <option value="beauty">Beauté & Santé</option>
              </select>
              {errors.categoryId && <p role="alert" className="text-xs text-destructive">{errors.categoryId.message}</p>}
            </div>
            <FormField
              id="tags-0"
              label="Tags (optionnel)"
              placeholder="Entrez les tags"
              icon={<Tag className="size-4" />}
              hint="Ajoutez des mots-clés pour faciliter la recherche"
              {...register("tags.0")}
            />
          </div>
        </div>

        {/* Images */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-4">Images</h2>
          <div className="border-2 border-dashed border-input rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <Upload className="size-8 text-muted-foreground mx-auto mb-2" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">Glissez-déposez vos images ici</p>
            <p className="text-xs text-muted-foreground/70 mt-1">PNG, JPG, WEBP jusqu&apos;à 5MB</p>
            <Button type="button" variant="outline" size="sm" className="mt-3 gap-1">
              <Plus className="size-4" aria-hidden="true" /> Ajouter des images
            </Button>
          </div>
        </div>

        {/* Pricing */}
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-4">Prix & Stock</h2>
          <div className="grid grid-cols-2 gap-4">
            <FormField
              id="price"
              label="Prix (FCFA)"
              type="number"
              placeholder="0"
              icon={<DollarSign className="size-4" />}
              error={errors.price?.message}
              {...register("price", { valueAsNumber: true })}
            />
            <FormField
              id="comparePrice"
              label="Ancien prix (optionnel)"
              type="number"
              placeholder="0"
              hint="Optionnel"
              error={errors.comparePrice?.message}
              {...register("comparePrice", { valueAsNumber: true })}
            />
            <div className="col-span-2">
              <FormField
                id="totalStock"
                label="Stock total"
                type="number"
                placeholder="0"
                error={errors.totalStock?.message}
                {...register("totalStock", { valueAsNumber: true })}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="ghost" render={<Link href="/seller/products" />} nativeButton={false}>Annuler</Button>
          <Button type="submit" disabled={loading}>
            {loading ? <span className="animate-spin inline-block size-4 border-2 border-current border-t-transparent rounded-full" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
            Publier le produit
          </Button>
        </div>
      </form>
    </div>
  );
}
