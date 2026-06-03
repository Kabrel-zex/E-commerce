"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { Store, Loader2, User, Mail, Phone, LucideOctagon, Move3d } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { vendorApi } from "@/lib/api/vendor.api";
import { parseApiError } from "@/lib/utils/error-handler";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { PasswordInput } from "@/components/ui/password-input";
import { createVendorSchema, type CreateVendorFormData } from "@/lib/validations/vendor";
import { authApi } from "@/lib/api/auth.api";
import RegisterPage from "../page";


export default function RegisterVendorPage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const users = useAuthStore((s) => s.user);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<CreateVendorFormData>({
    resolver: zodResolver(createVendorSchema),
    mode: "onChange",
  });

  const formValues = watch();

  if (!users) {


    return <RegisterPage />
  }


  const onSubmit = async (data: CreateVendorFormData) => {
    setLoading(true);
    setError("");
    try {

      const res = await vendorApi.register({
        userId: users.id,
        name: data.name,
        description: data.description,
        email: data.email,
        logo: data.logo,
        phone: data.phone || undefined,
        banner: data.banner,
        payoutMethod: data.payoutMethod,
        payoutReference: data.payoutReference,
        bankName: data.bankName,
        bankAccount: data.bankAccount,
      });
      users.role = "VENDOR";
      setUser(users);
      router.push(`/seller`);
    } catch (err: unknown) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Store className="size-6 text-primary" aria-hidden="true" />
        <h1 className="text-2xl font-bold">Devenir vendeur</h1>
      </div>
      {error && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 mb-4 text-sm" role="alert">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">

        <fieldset className="border border-border rounded-xl p-4">
          <legend className="text-sm font-semibold px-2">Vos informations</legend>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <FormField
                id="logo"
                type="file"
                label="Logo"
                icon={<LucideOctagon className="size-4" />}
                error={errors.logo?.message}
                showSuccess
                isValid={!!formValues.logo && !errors.logo}
                {...register("logo")}
              />
              <FormField
                id="banner"
                type="file"
                label="Banner"
                icon={<LucideOctagon className="size-4" />}
                error={errors.banner?.message}
                showSuccess
                isValid={!!formValues.banner && !errors.banner}
                {...register("banner")}
              />

            </div>
            <FormField
              id="email"
              label="Email"
              type="email"
              defaultValue={users.email}
              autoComplete="email"
              placeholder="nom@exemple.com"
              icon={<Mail className="size-4" />}
              error={errors.email?.message}
              showSuccess
              isValid={!!formValues.email && !errors.email}
              {...register("email")}
            />
            <FormField
              id="payoutMethod"

              label="payoutMethod"
              icon={<Move3d className="size-4" />}
              error={errors.payoutMethod?.message}
              showSuccess
              isValid={!!formValues.payoutMethod && !errors.payoutMethod}
              {...register("payoutMethod")}
            />
            <FormField
              id="phone"
              label="Téléphone"
              type="tel"
              icon={<Phone className="size-4" />}
              error={errors.phone?.message}
              {...register("phone")}
            />

            <FormField
              id="bankName"
              label="Nom de la banque"
              icon={<User className="size-4" />}
              error={errors.bankName?.message}
              showSuccess
              isValid={!!formValues.bankName && !errors.bankName}
              {...register("bankName")}
            />
            <FormField
              id="bankAccount"
              label="Numéro de compte bancaire"
              icon={<User className="size-4" />}
              error={errors.bankAccount?.message}
              showSuccess
              isValid={!!formValues.bankAccount && !errors.bankAccount}
              {...register("bankAccount")}
            />

          </div>
        </fieldset>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (
            <><Loader2 className="size-4 animate-spin mr-2" aria-hidden="true" />Création en cours...</>
          ) : (
            <><Store className="size-4 mr-2" aria-hidden="true" />Valider</>
          )}
        </Button>
      </form>
      <p className="text-center text-sm mt-4">
        Déjà un compte ? <Link href="/login" className="text-primary hover:underline">Se connecter</Link>
      </p>
    </div>
  );
}
