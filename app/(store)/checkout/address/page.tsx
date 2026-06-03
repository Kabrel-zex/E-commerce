"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { CheckoutStepper } from "../_components/checkout-stepper";
import { addressSchema, type AddressFormData } from "@/lib/validations/address";

export default function CheckoutAddressPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    mode: "onChange",
  });

  const formValues = watch();

  const onSubmit = (data: AddressFormData) => {
    sessionStorage.setItem("checkout_address", JSON.stringify(data));
    router.push("/checkout/shipping");
  };

  return (
    <div>
      <CheckoutStepper current="address" />

      <section className="rounded-xl bg-card text-card-foreground border shadow-sm p-6 md:p-8">
        <h1 className="text-xl font-semibold flex items-center gap-2">
          <MapPin className="size-5 text-primary" aria-hidden="true" />
          Adresse de livraison
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4 mt-6"
          aria-label="Formulaire d'adresse de livraison"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                className="h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base md:text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
                {...register("country")}
              >
                <option value="">Choisir</option>
                <option value="SN">Sénégal</option>
                <option value="CI">Côte d&apos;Ivoire</option>
                <option value="CM">Cameroun</option>
                <option value="FR">France</option>
                <option value="BE">Belgique</option>
              </select>
            </div>
          </div>

          <FormField
            id="phone"
            label="Téléphone"
            type="tel"
            inputMode="tel"
            placeholder="+221…"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />

          <div className="flex justify-between items-center pt-4 flex-wrap gap-3">
            <Button variant="ghost" render={<Link href="/cart" />}>
              <ArrowLeft className="size-4" aria-hidden="true" /> Retour au panier
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              Continuer <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
