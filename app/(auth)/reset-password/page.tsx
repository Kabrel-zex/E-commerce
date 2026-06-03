"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense, useRef } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle, KeyRound, Loader2 } from "lucide-react";
import { authApi } from "@/lib/api/auth.api";
import { parseApiError } from "@/lib/utils/error-handler";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, type ResetPasswordFormData } from "@/lib/validations/auth.schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get("email") || "";
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
  });

  const formValues = watch();

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(""));
      inputRefs.current[5]?.focus();
    }
  };

  const otpCode = otp.join("");

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (otpCode.length !== 6) {
      setError("Veuillez entrer le code à 6 chiffres reçu par email.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const token = btoa(`${email}:${otpCode}`);
      await authApi.resetPassword({ token, newPassword: data.password });
      setSuccess(true);
      setTimeout(() => router.push("/login"), 2500);
    } catch (err: unknown) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-xl bg-card text-card-foreground shadow-xl p-6 text-center">
        <CheckCircle className="size-16 text-success mx-auto mb-4" aria-hidden="true" />
        <h1 className="text-xl font-bold">Mot de passe réinitialisé !</h1>
        <p className="text-muted-foreground text-sm">Redirection vers la connexion...</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-card text-card-foreground shadow-xl p-6">
      <h1 className="text-2xl font-bold">Nouveau mot de passe</h1>
      <p className="text-muted-foreground text-sm mb-4">
        Entrez le code reçu par email{email && <> à <strong>{email}</strong></>} puis choisissez un nouveau mot de passe.
      </p>

      {error && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 mb-4 text-sm" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* OTP input */}
        <div className="space-y-1">
          <label className="flex items-center gap-1 text-sm font-medium"><KeyRound className="size-4" aria-hidden="true" />Code de vérification</label>
          <div className="flex justify-center gap-2" onPaste={handleOtpPaste}>
            {otp.map((digit, i) => (
              <Input
                key={`otp-digit-${i}`}
                ref={(el) => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="w-11 h-12 text-center text-xl font-mono font-bold p-0"
                autoFocus={i === 0}
              />
            ))}
          </div>
        </div>

        <PasswordInput
          id="password"
          label="Nouveau mot de passe"
          autoComplete="new-password"
          showStrengthMeter
          showRequirements
          error={errors.password?.message}
          value={formValues.password || ""}
          {...register("password")}
        />

        <PasswordInput
          id="confirmPassword"
          label="Confirmer"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          value={formValues.confirmPassword || ""}
          {...register("confirmPassword")}
        />

        <Button type="submit" className="w-full" disabled={loading || otpCode.length !== 6}>
          {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : "Réinitialiser"}
        </Button>
      </form>

      <Link href="/login" className="text-primary hover:underline text-sm text-center mt-2 block">Retour à la connexion</Link>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="flex justify-center p-8"><Loader2 className="size-8 animate-spin text-muted-foreground" aria-hidden="true" /></div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
