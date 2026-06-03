"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { addressSchema, type AddressFormData } from "@/lib/validations/address";
import { authApi } from "@/lib/api/auth.api";
import { parseApiError } from "@/lib/utils/error-handler";

export default function NewAddressPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { register, handleSubmit, watch, formState: { errors } } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    mode: "onChange",
    defaultValues: { isDefault: false },
  });

  const formValues = watch();

  const onSubmit = async (data: AddressFormData) => {
    setLoading(true);
    setError("");
    try {
      await authApi.addAddress(data);
      router.push("/account/addresses");
    } catch (err: unknown) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/account/addresses" className="inline-flex items-center justify-center size-8 rounded-md hover:bg-muted transition-colors"><ArrowLeft className="size-4" aria-hidden="true" /></Link>
        <h1 className="text-2xl font-bold">Ajouter une adresse</h1>
      </div>
      {error && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 mb-4 text-sm" role="alert">{error}</div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <FormField
            id="firstName"
            label="Prénom"
            autoComplete="given-name"
            error={errors.firstName?.message}
            isValid={!!formValues.firstName && !errors.firstName}
            showSuccess
            {...register("firstName")}
          />
          <FormField
            id="lastName"
            label="Nom"
            autoComplete="family-name"
            error={errors.lastName?.message}
            isValid={!!formValues.lastName && !errors.lastName}
            showSuccess
            {...register("lastName")}
          />
        </div>
        <FormField
          id="addressLine1"
          label="Adresse"
          placeholder="Rue, numéro"
          autoComplete="address-line1"
          error={errors.addressLine1?.message}
          {...register("addressLine1")}
        />
        <FormField
          id="addressLine2"
          label="Complément (optionnel)"
          placeholder="Appartement, étage…"
          autoComplete="address-line2"
          hint="Optionnel"
          {...register("addressLine2")}
        />
        <div className="grid grid-cols-3 gap-3">
          <FormField
            id="city"
            label="Ville"
            autoComplete="address-level2"
            error={errors.city?.message}
            {...register("city")}
          />
          <FormField
            id="postalCode"
            label="Code postal"
            inputMode="numeric"
            autoComplete="postal-code"
            error={errors.postalCode?.message}
            {...register("postalCode")}
          />
          <div className="space-y-1.5">
            <label htmlFor="country" className="text-sm font-medium">Pays</label>
            <select
              id="country"
              aria-invalid={!!errors.country}
              autoComplete="country"
              className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive"
              {...register("country")}
            >
              <option value="">Choisir</option>
              <option value="SN">Sénégal</option>
              <option value="CI">Côte d&apos;Ivoire</option>
              <option value="CM">Cameroun</option>
              <option value="FR">France</option>
              <option value="BE">Belgique</option>
            </select>
            {errors.country && <p role="alert" className="text-xs text-destructive">{errors.country.message}</p>}
          </div>
        </div>
        <FormField
          id="phone"
          label="Téléphone"
          type="tel"
          placeholder="+221…"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="size-4 rounded border border-primary text-primary focus-visible:ring-1 focus-visible:ring-ring" {...register("isDefault")} />
          <span className="text-sm">Définir comme adresse par défaut</span>
        </label>
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" render={<Link href="/account/addresses" />}>Annuler</Button>
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <><Save className="size-4" aria-hidden="true" /> Enregistrer</>}
          </Button>
        </div>
      </form>
    </div>
  );
}
