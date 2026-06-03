"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Store, CreditCard, Bell, Save, Loader2, CheckCircle, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { vendorApi } from "@/lib/api/vendor.api";
import type { UpdateVendorRequest, VendorProfile } from "@/types/vendor.types";

export default function SellerSettingsPage() {
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["vendor-settings"],
    queryFn: () => vendorApi.getSettings().then((r) => r.data),
  });

  const [form, setForm] = useState<UpdateVendorRequest>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name,
        description: profile.description,
        email: profile.email,
        phone: profile.phone ?? "",
        banner: profile.banner ?? "",
        payoutMethod: profile.payoutMethod ?? "",
      });
    }
  }, [profile]);

  const mutation = useMutation({
    mutationFn: (data: UpdateVendorRequest) => vendorApi.updateSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor-settings"] });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    },
  });

  const handleSave = () => mutation.mutate(form);
  const update = (key: keyof UpdateVendorRequest, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const STATUS_MAP: Record<string, { label: string; badge: string }> = {
    PENDING: { label: "En attente de vérification", badge: "bg-warning/10 text-warning" },
    ACTIVE: { label: "Compte vérifié", badge: "bg-success/10 text-success" },
    SUSPENDED: { label: "Compte suspendu", badge: "bg-destructive/10 text-destructive" },
    REJECTED: { label: "Compte rejeté", badge: "bg-destructive/10 text-destructive" },
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
      </div>
    );
  }

  const st = STATUS_MAP[profile?.status ?? "PENDING"];

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Paramètres</h1>
        <span className={`inline-flex items-center rounded-full text-xs font-medium px-2 py-0.5 ${st?.badge}`}>{st?.label}</span>
      </div>

      {/* Account status */}
      {profile && (
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="size-5 text-primary" aria-hidden="true" />
            <h2 className="font-semibold">Statut du compte</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground text-xs">KYC</p>
              <p className="font-medium">{profile.kycStatus}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Stripe</p>
              <p className="font-medium">{profile.stripeConnected ? "Connecté" : "Non connecté"}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Boutiques</p>
              <p className="font-medium">{profile.shopCount}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Produits</p>
              <p className="font-medium">{profile.productCount}</p>
            </div>
          </div>
        </div>
      )}

      {/* Store info */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <Store className="size-5 text-primary" aria-hidden="true" />
          <h2 className="font-semibold">Informations vendeur</h2>
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <Label className="text-sm">Nom</Label>
            <Input type="text" className="h-8" value={form.name ?? ""} onChange={(e) => update("name", e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-sm">Description</Label>
            <textarea className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={3} value={form.description ?? ""} onChange={(e) => update("description", e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-sm">Email professionnel</Label>
            <Input type="email" className="h-8" value={form.email ?? ""} onChange={(e) => update("email", e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-sm">Téléphone</Label>
            <Input type="tel" className="h-8" value={form.phone ?? ""} onChange={(e) => update("phone", e.target.value)} />
          </div>
        </div>
      </div>

      {/* Payout settings */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <CreditCard className="size-5 text-primary" aria-hidden="true" />
          <h2 className="font-semibold">Paiements & Versements</h2>
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <Label className="text-sm">Méthode de paiement</Label>
            <select className="flex h-8 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" value={form.payoutMethod ?? ""} onChange={(e) => update("payoutMethod", e.target.value)}>
              <option value="">Sélectionner...</option>
              <option value="stripe">Virement bancaire (Stripe Connect)</option>
              <option value="orange_money">Orange Money</option>
              <option value="wave">Wave</option>
              <option value="bank_transfer">Virement bancaire</option>
            </select>
          </div>
          <div className="space-y-1">
            <Label className="text-sm">Référence de paiement</Label>
            <Input type="text" className="h-8" value={form.payoutReference ?? ""} onChange={(e) => update("payoutReference", e.target.value)} placeholder="IBAN, numéro mobile money..." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-sm">Banque</Label>
              <Input type="text" className="h-8" value={form.bankName ?? ""} onChange={(e) => update("bankName", e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label className="text-sm">N° de compte</Label>
              <Input type="text" className="h-8" value={form.bankAccount ?? ""} onChange={(e) => update("bankAccount", e.target.value)} />
            </div>
          </div>
          <div className="rounded-lg bg-info/10 text-info border border-info/20 p-3 text-sm" role="alert">
            Les versements sont effectués automatiquement chaque semaine.
          </div>
        </div>
      </div>

      {/* Notification preferences */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="size-5 text-primary" aria-hidden="true" />
          <h2 className="font-semibold">Notifications</h2>
        </div>
        <div className="space-y-3">
          {["Nouvelles commandes", "Avis clients", "Stock faible", "Paiements reçus"].map((label) => (
            <label key={label} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm">{label}</span>
              <input type="checkbox" className="h-5 w-5 rounded border border-input accent-primary" defaultChecked />
            </label>
          ))}
        </div>
      </div>

      <Button
        onClick={handleSave}
        disabled={mutation.isPending}
      >
        {mutation.isPending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : saved ? (
          <CheckCircle className="size-4" aria-hidden="true" />
        ) : (
          <Save className="size-4" aria-hidden="true" />
        )}
        {saved ? "Enregistré !" : "Enregistrer les modifications"}
      </Button>
    </div>
  );
}
