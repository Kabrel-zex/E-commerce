"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense, useRef } from "react";
import { Mail, CheckCircle, Loader2 } from "lucide-react";
import { authApi } from "@/lib/api/auth.api";
import { parseApiError } from "@/lib/utils/error-handler";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get("email") || "";
  const accountType = searchParams.get("type") || "";
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [resendMsg, setResendMsg] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(""));
      inputRefs.current[5]?.focus();
    }
  };

  const code = otp.join("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return;
    setError("");
    setLoading(true);
    try {
      await authApi.verifyEmail(code);
      setSuccess(true);
      if (accountType === "B2B_BUYER") {
        router.push("/register/b2b?accountType=B2B_BUYER");
      } else if (accountType === "B2C_BUYER") {
        router.push("/account");
      } else if (accountType == "VENDOR") {
        router.push("/register/vendor?accountType=VENDOR");
      } else {
        router.push("/login");
      }
    } catch (err) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      setError("Email manquant. Veuillez vous réinscrire.");
      return;
    }
    setResending(true);
    setResendMsg("");
    setError("");
    try {
      await authApi.resendOtp(email);
      setResendMsg("Code renvoyé ! Vérifiez votre boîte mail.");
    } catch (err) {
      setError(parseApiError(err).message);
    } finally {
      setResending(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-xl bg-card text-card-foreground shadow-xl p-6 text-center">
        <CheckCircle className="size-16 text-success mx-auto mb-4" aria-hidden="true" />
        <h1 className="text-xl font-bold">Email vérifié !</h1>
        <p className="text-muted-foreground text-sm">Redirection vers la connexion...</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-card text-card-foreground shadow-xl border p-8 text-center">
      <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <Mail className="size-8 text-primary" aria-hidden="true" />
      </div>
      <h1 className="text-2xl font-bold">Vérifiez votre email</h1>
      <p className="text-muted-foreground text-sm mt-2 max-w-sm mx-auto">
        Nous avons envoyé un code à 6 chiffres à
        {email && <strong className="text-foreground"> {email}</strong>}.
        Entrez-le ci-dessous pour activer votre compte.
      </p>

      {error && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 mt-4 text-sm" role="alert">
          {error}
        </div>
      )}
      {resendMsg && (
        <div className="rounded-lg bg-success/10 border border-success/30 text-success px-4 py-3 mt-4 text-sm" role="alert">
          {resendMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="flex justify-center gap-2" onPaste={handlePaste}>
          {otp.map((digit, i) => (
            <Input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-12 h-14 text-center text-2xl font-mono font-bold p-0"
              autoFocus={i === 0}
            />
          ))}
        </div>

        <Button type="submit" className="w-full" disabled={loading || code.length !== 6}>
          {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : "Vérifier mon email"}
        </Button>
      </form>

      <div className="mt-4 space-y-2">
        <Button variant="outline" size="sm" className="w-full" onClick={handleResend} disabled={resending}>
          {resending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : "Renvoyer le code"}
        </Button>
        <Button variant="ghost" size="sm" className="w-full" render={<Link href="/login" />}>
          Retour à la connexion
        </Button>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-12"><Loader2 className="size-8 animate-spin text-muted-foreground" aria-hidden="true" /></div>}>
      <VerifyEmailForm />
    </Suspense>
  );
}
