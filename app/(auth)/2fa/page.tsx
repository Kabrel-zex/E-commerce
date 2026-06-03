"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Shield, Loader2 } from "lucide-react";
import { authApi } from "@/lib/api/auth.api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";


export default function TwoFactorPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return;
    setLoading(true);
    setError("");
    try {
      await authApi.verify2FA({ code });
      router.push(callbackUrl);
    } catch {
      setError("Code invalide. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl bg-card text-card-foreground shadow-xl border p-8 text-center">
      <div className="size-16 mx-auto mb-5 rounded-2xl bg-primary/10 flex items-center justify-center">
        <Shield className="size-8 text-primary" aria-hidden="true" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Vérification 2FA</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Entrez le code à 6 chiffres généré par votre application d&apos;authentification
      </p>

      {error && (
        <div className="rounded-lg bg-error/10 border border-error/30 text-error px-4 py-3 mb-4 text-sm" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          type="text"
          inputMode="numeric"
          maxLength={6}
          className="text-center tracking-[0.5em] w-full font-mono text-2xl h-14"
          placeholder="000000"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          autoFocus
          aria-label="Code 2FA"
        />
        <Button type="submit" className="w-full" disabled={loading || code.length !== 6}>
          {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : "Vérifier"}
        </Button>
      </form>

      <p className="text-xs text-muted-foreground/60 mt-5">
        Code non reçu ? Vérifiez votre application authenticator.
      </p>
    </div>
  );
}
