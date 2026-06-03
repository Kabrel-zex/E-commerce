"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Store, FileCheck, CreditCard, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { vendorApi } from "@/lib/api/vendor.api";
import { useAuthStore } from "@/stores/auth.store";
import type { CreateVendorRequest } from "@/types/vendor.types";

const STEPS = [
  { label: "Informations boutique", icon: Store },
  { label: "Documents KYC", icon: FileCheck },
  { label: "Configuration paiement", icon: CreditCard },
  { label: "Terminé", icon: CheckCircle },
];

export default function SellerOnboardingPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    payoutMethod: "bank_transfer",
    payoutReference: "",
    bankName: "",
    bankAccount: "",
  });

  const update = (key: string, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const registerMutation = useMutation({
    mutationFn: (data: CreateVendorRequest) => vendorApi.createShop(data),
    onSuccess: () => {
      setError(null);
      setStep(3);
    },
    onError: (err: any) => {
      setError(err?.response?.data?.message ?? "Erreur lors de l'inscription. Veuillez réessayer.");
    },
  });

  const handleFinish = () => {
    if (!user?.id) {
      setError("Vous devez être connecté pour vous inscrire comme vendeur.");
      return;
    }
    registerMutation.mutate({
      userId: user.id,
      name: form.name,
      description: form.description || undefined,
      email: form.email || undefined,
      phone: form.phone || undefined,
      payoutMethod: form.payoutMethod || undefined,
      payoutReference: form.payoutReference || undefined,
      bankName: form.bankName || undefined,
      bankAccount: form.bankAccount || undefined,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-center mb-8">Bienvenue sur ShopConnect Seller</h1>
      <div className="flex items-center justify-between w-full mb-8">
        {STEPS.map((s, i) => (
          <div key={i} className={`flex flex-col items-center gap-1 flex-1 ${i < step ? "text-primary" : i === step ? "text-primary font-medium" : "text-muted-foreground"}`}>
            <div className={`size-8 rounded-full flex items-center justify-center text-sm ${i <= step ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{i + 1}</div>
            <span className="text-xs">{s.label}</span>
          </div>
        ))}
      </div>

      {error && (
        <div className="rounded-lg bg-destructive/10 text-destructive border border-destructive/20 p-3 mb-4 flex items-center gap-2 text-sm" role="alert">
          <AlertCircle className="size-4" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {step === 0 && (
        <div className="space-y-4">
          <div className="space-y-1">
            <Label>Nom de votre enseigne *</Label>
            <Input type="text" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Ma Boutique" />
          </div>
          <div className="space-y-1">
            <Label>Description</Label>
            <textarea className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={3} value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="Décrivez votre activité..." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Email professionnel</Label>
              <Input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Téléphone</Label>
              <Input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
            </div>
          </div>
          <Button className="w-full" onClick={() => form.name.trim() ? setStep(1) : setError("Le nom est requis")} disabled={!form.name.trim()}>Suivant</Button>
        </div>
      )}
      {step === 1 && (
        <div className="space-y-4">
          <div className="space-y-1"><Label>Pièce d&apos;identité</Label><input type="file" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:mr-3 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-sm file:bg-muted file:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" /></div>
          <div className="space-y-1"><Label>Registre de commerce</Label><input type="file" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:mr-3 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-sm file:bg-muted file:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" /></div>
          <p className="text-xs text-muted-foreground">Les documents KYC seront vérifiés manuellement sous 24-48h.</p>
          <div className="flex gap-3"><Button variant="ghost" className="flex-1" onClick={() => setStep(0)}>Retour</Button><Button className="flex-1" onClick={() => setStep(2)}>Suivant</Button></div>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-4">
          <div className="space-y-1">
            <Label>Mode de paiement</Label>
            <select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" value={form.payoutMethod} onChange={(e) => update("payoutMethod", e.target.value)}>
              <option value="bank_transfer">Virement bancaire</option>
              <option value="orange_money">Orange Money</option>
              <option value="wave">Wave</option>
              <option value="stripe">Stripe Connect</option>
            </select>
          </div>
          <div className="space-y-1">
            <Label>Référence de paiement</Label>
            <Input type="text" value={form.payoutReference} onChange={(e) => update("payoutReference", e.target.value)} placeholder="IBAN, numéro mobile money..." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Banque</Label>
              <Input type="text" value={form.bankName} onChange={(e) => update("bankName", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>N° de compte</Label>
              <Input type="text" value={form.bankAccount} onChange={(e) => update("bankAccount", e.target.value)} />
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" className="flex-1" onClick={() => setStep(1)}>Retour</Button>
            <Button className="flex-1" onClick={handleFinish} disabled={registerMutation.isPending}>
              {registerMutation.isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              Terminer l&apos;inscription
            </Button>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="text-center py-8">
          <CheckCircle className="size-16 text-success mx-auto mb-4" aria-hidden="true" />
          <h2 className="text-xl font-bold mb-2">Inscription terminée !</h2>
          <p className="text-sm text-muted-foreground mb-6">Votre compte vendeur est en cours de vérification. Vous serez notifié une fois approuvé.</p>
          <Button onClick={() => router.push("/seller")}>Accéder au dashboard</Button>
        </div>
      )}
    </div>
  );
}
