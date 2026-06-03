"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, UserPlus, Mail, User, Phone } from "lucide-react";

import { useAuthStore } from "@/stores/auth.store";
import { authApi } from "@/lib/api/auth.api";
import { parseApiError } from "@/lib/utils/error-handler";
import {
  registerSchema,
  type RegisterFormData,
} from "@/lib/validations/auth.schema";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { PasswordInput } from "@/components/ui/password-input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

const ACCOUNT_TYPES = [
  { label: "Particulier", href: "/register" },
  { label: "B2B", href: "/register/b2b" },
  { label: "Vendeur", href: "/register/vendor" },
] as const;

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      accountType: "Particulier",
    },
  });

  const formValues = watch();

  const onSubmit = async (data: RegisterFormData) => {
    setError("");
    setLoading(true);
    try {
      const roleMap = {
        "Particulier": "B2C_BUYER",
        "B2B": "B2B_BUYER",
        "Vendeur": "VENDOR",
      } as const;

      const res = await authApi.register({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        name: `${data.firstName} ${data.lastName}`,
        phone: data.phone || undefined,
        role: "B2C_BUYER",
      });
      const { accessToken, refreshToken, expiresIn, user } = res.data;
      setAuth(user, accessToken, refreshToken, expiresIn);
      router.push(`/verify-email?email=${encodeURIComponent(data.email)}&type=${data.accountType}`);
    } catch (err: unknown) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Créer un compte</h1>
        <p className="text-muted-foreground text-balance text-sm">
          Rejoignez ShopConnect en quelques secondes
        </p>
      </div>


      {error && (
        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertTitle>Inscription impossible</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-4"
        noValidate
        aria-busy={loading || isSubmitting}
      >
        <div className="grid grid-cols-2 gap-3">
          <FormField
            id="firstName"
            label="Prénom"
            autoComplete="given-name"
            icon={<User className="size-4" />}
            error={errors.firstName?.message}
            showSuccess
            isValid={!!formValues.firstName && !errors.firstName}
            {...register("firstName")}
          />
          <FormField
            id="lastName"
            label="Nom"
            autoComplete="family-name"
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
          autoComplete="email"
          placeholder="nom@exemple.com"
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
          autoComplete="tel"
          placeholder="+221 7X XXX XX XX"
          icon={<Phone className="size-4" />}
          error={errors.phone?.message}
          {...register("phone")}
        />

        <PasswordInput
          id="password"
          label="Mot de passe"
          autoComplete="new-password"
          showStrengthMeter
          showRequirements
          error={errors.password?.message}
          value={formValues.password || ""}
          {...register("password")}
        />

        <PasswordInput
          id="confirmPassword"
          label="Confirmer le mot de passe"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          value={formValues.confirmPassword || ""}
          {...register("confirmPassword")}
        />

        <div
          role="group"
          aria-label="Type de compte"
          className="bg-muted text-muted-foreground inline-flex w-full items-center justify-stretch rounded-md p-1"
        >
          {ACCOUNT_TYPES.map((t) => (
            <label
              key={t.href}
              className={cn(
                "flex-1 rounded-sm px-3 py-1.5 text-center text-sm font-medium transition-colors cursor-pointer",
                formValues.accountType === t.label
                  ? "bg-background text-foreground shadow-sm"
                  : "hover:text-foreground",
              )}
            >
              <input
                type="radio"
                className="sr-only"
                {...register("accountType")}
                value={t.label}
              />
              {t.label}
            </label>
          ))}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={loading || isSubmitting}
          className="w-full"
        >
          {loading || isSubmitting ? (
            <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          ) : (
            <>
              <UserPlus className="size-4" />
              Créer mon compte
            </>
          )}
        </Button>
      </form>

      <p className="text-muted-foreground text-center text-sm">
        Déjà inscrit&nbsp;?{" "}
        <Link
          href="/login"
          className="text-foreground font-medium underline-offset-4 hover:underline"
        >
          Se connecter
        </Link>
      </p>
    </div>
  );
}
