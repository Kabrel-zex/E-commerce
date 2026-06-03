"use client";
import { useState } from "react";
import { Shield, QrCode, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Setup2FAPage() {
  const [step, setStep] = useState<"intro" | "qr" | "verify">("intro");
  const [code, setCode] = useState("");
  const secret = "JBSWY3DPEHPK3PXP";

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold mb-6">Configuration 2FA</h1>
      {step === "intro" && (
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5 text-center">
          <Shield className="size-12 text-primary mx-auto mb-3" aria-hidden="true" />
          <h2 className="font-semibold">Authentification à deux facteurs</h2>
          <p className="text-sm text-muted-foreground mt-2">Renforcez la sécurité de votre compte en activant le 2FA via une application TOTP (Google Authenticator, Authy).</p>
          <Button className="mt-4" onClick={() => setStep("qr")}>Commencer la configuration</Button>
        </div>
      )}
      {step === "qr" && (
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5 text-center">
          <QrCode className="size-32 text-foreground/20 mx-auto mb-3" aria-hidden="true" />
          <p className="text-sm text-muted-foreground mb-2">Scannez le QR code avec votre application authenticator</p>
          <div className="flex items-center justify-center gap-2 bg-muted rounded-lg px-3 py-2">
            <code className="text-xs font-mono">{secret}</code>
            <Button variant="ghost" size="sm" aria-label="Copier"><Copy className="size-3" aria-hidden="true" /></Button>
          </div>
          <Button className="mt-4" onClick={() => setStep("verify")}>Suivant</Button>
        </div>
      )}
      {step === "verify" && (
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold text-center mb-4">Vérification</h2>
          <p className="text-sm text-muted-foreground text-center mb-4">Entrez le code à 6 chiffres affiché dans votre application</p>
          <Input type="text" inputMode="numeric" maxLength={6} className="text-center tracking-[0.5em] font-mono" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} aria-label="Code 2FA" />
          <Button className="w-full mt-4" disabled={code.length !== 6}>Activer le 2FA</Button>
        </div>
      )}
    </div>
  );
}
