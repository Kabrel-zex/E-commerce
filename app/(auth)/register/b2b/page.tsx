"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, ArrowLeft, Loader2 } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { b2bApi } from "@/lib/api/b2b.api";
import { parseApiError } from "@/lib/utils/error-handler";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { PasswordInput } from "@/components/ui/password-input";
import { StepIndicator } from "@/components/ui/step-indicator";
import { FormProgress } from "@/components/ui/form-progress";
import { registerB2BSchema, RegisterB2BFromData } from "@/lib/validations/auth.schema";

import { useFormAutosave } from "@/lib/hooks/use-form-autosave";

const STEPS = [
  { label: "Entreprise", description: "Informations société" },
  { label: "Responsable", description: "Contact principal" },
  { label: "Sécurité", description: "Mot de passe" },
];

export default function RegisterB2BPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, trigger, formState: { errors } } = useForm<RegisterB2BFromData>({
    resolver: zodResolver(registerB2BSchema),
    mode: "onChange",
  });

  const formValues = watch();
  const { isSaving } = useFormAutosave({
    watch,
    onSave: () => { },
    storageKey: "register-b2b-draft",
  });

  const totalFields = 9;
  const completedFields = [
    formValues.companyName,
    formValues.siret,
    formValues.iban,
    formValues.firstName,
    formValues.lastName,
    formValues.email,
    formValues.phone,
    formValues.password,
    formValues.confirmPassword,
  ].filter(Boolean).length;

  const nextStep = async () => {
    let isValid = false;
    if (currentStep === 1) {
      isValid = await trigger(["companyName", "siret", "iban"]);
    } else if (currentStep === 2) {
      isValid = await trigger(["firstName", "lastName", "email", "phone"]);
    }
    if (isValid && currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const onSubmit = async (data: RegisterB2BFromData) => {
    setLoading(true);
    setError("");
    try {
      const res = await b2bApi.registerWithAccount({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        phone: data.phone || undefined,
        companyName: data.companyName,
        siret: data.siret,
        iban: data.iban || undefined,
      });
      const { accessToken, refreshToken, expiresIn, user } = res.data;
      setAuth(user, accessToken, refreshToken, expiresIn);
      localStorage.removeItem("register-b2b-draft");
      router.push(`/verify-email?email=${encodeURIComponent(data.email)}`);
    } catch (err: unknown) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/20 p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="size-4" />
            Retour à l'accueil
          </Link>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Building2 className="size-8 text-primary" aria-hidden="true" />
            <h1 className="text-3xl font-bold">Inscription Entreprise</h1>
          </div>
          <p className="text-muted-foreground">Accédez aux tarifs B2B et aux fonctionnalités entreprise</p>
        </div>

        <div className="rounded-xl bg-card text-card-foreground border shadow-lg p-6 md:p-8">
          <StepIndicator
            steps={STEPS}
            currentStep={currentStep}
            completedSteps={currentStep > 1 ? [1] : currentStep > 2 ? [1, 2] : []}
            className="mb-8"
          />

          <FormProgress
            totalFields={totalFields}
            completedFields={completedFields}
            requiredFields={9}
            className="mb-6"
          />

          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 mb-6 text-sm" role="alert">
              {error}
            </div>
          )}

          {isSaving && (
            <div className="text-xs text-muted-foreground mb-4 flex items-center gap-2">
              <span className="inline-block size-2 rounded-full bg-primary animate-pulse" />
              Sauvegarde automatique...
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
            <fieldset className="border border-border rounded-xl p-4">
              <legend className="text-sm font-semibold px-2">Entreprise</legend>
              <div className="space-y-3">
                <FormField
                  id="companyName"
                  label="Raison sociale"
                  error={errors.companyName?.message}
                  isValid={!!formValues.companyName && !errors.companyName}
                  showSuccess
                  {...register("companyName")}
                />
                <div className="grid grid-cols-2 gap-3">
                  <FormField
                    id="siret"
                    label="SIRET"
                    maxLength={14}
                    error={errors.siret?.message}
                    isValid={!!formValues.siret && !errors.siret}
                    showSuccess
                    {...register("siret")}
                  />

                </div>
                {/* <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label htmlFor="industry" className="text-sm font-medium">Secteur d&apos;activité</label>
                    <select
                      id="industry"
                      aria-invalid={!!errors.industry}
                      className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive"
                      {...register("industry")}
                    >
                      <option value="">Sélectionner</option>
                      <option value="tech">Technologie</option>
                      <option value="retail">Commerce de détail</option>
                      <option value="industry">Industrie</option>
                      <option value="services">Services</option>
                      <option value="other">Autre</option>
                    </select>
                    {errors.industry && <p role="alert" className="text-xs text-destructive">{errors.industry.message}</p>}
                  </div> */}
                <FormField
                  id="iban"
                  label="IBAN"
                  error={errors.iban?.message}
                  isValid={!!formValues.iban && !errors.iban}
                  showSuccess
                  {...register("iban")}
                />
              </div>

            </fieldset>

            <fieldset className="border border-border rounded-xl p-4">
              <legend className="text-sm font-semibold px-2">Responsable du compte</legend>
              <div className="space-y-3">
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
                  id="email"
                  label="Email professionnel"
                  type="email"
                  autoComplete="email"
                  placeholder="contact@entreprise.com"
                  error={errors.email?.message}
                  isValid={!!formValues.email && !errors.email}
                  showSuccess
                  {...register("email")}
                />
                <FormField
                  id="phone"
                  label="Téléphone"
                  type="tel"
                  autoComplete="tel"
                  hint="Optionnel"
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
              </div>
            </fieldset>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <><Loader2 className="size-4 animate-spin mr-2" aria-hidden="true" />Création en cours...</>
              ) : (
                "Créer le compte entreprise"
              )}
            </Button>
          </form>
          <p className="text-center text-sm mt-4">
            Déjà un compte ? <Link href="/login" className="text-primary hover:underline">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
