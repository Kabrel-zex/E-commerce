"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CreditCard,
  Smartphone,
  ArrowLeft,
  Lock,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { CheckoutStepper } from "../_components/checkout-stepper";

type PaymentMethodType = "stripe" | "orange_money" | "wave";

interface PaymentOption {
  id: PaymentMethodType;
  label: string;
  description: string;
  icon: typeof CreditCard;
  iconClassName?: string;
  badges?: string[];
}

const PAYMENT_METHODS: PaymentOption[] = [
  {
    id: "stripe",
    label: "Carte bancaire",
    description: "Visa, Mastercard, AMEX",
    icon: CreditCard,
    badges: ["Visa", "MC"],
  },
  {
    id: "orange_money",
    label: "Orange Money",
    description: "Paiement mobile via USSD",
    icon: Smartphone,
    iconClassName: "text-orange-500",
  },
  {
    id: "wave",
    label: "Wave",
    description: "Paiement mobile Wave",
    icon: Smartphone,
    iconClassName: "text-blue-500",
  },
];

export default function CheckoutPaymentPage() {
  const router = useRouter();
  const [method, setMethod] = useState<PaymentMethodType>("stripe");
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    // TODO: intégration paiement back-end
    setTimeout(() => {
      router.push("/checkout/confirmation");
    }, 1500);
  };

  return (
    <div>
      <CheckoutStepper current="payment" />

      <section className="rounded-xl bg-card text-card-foreground border shadow-sm p-6 md:p-8">
        <h1 className="text-xl font-semibold flex items-center gap-2">
          <CreditCard className="size-5 text-primary" aria-hidden="true" />
          Mode de paiement
        </h1>

        <fieldset
          className="space-y-3 mt-6"
          aria-label="Choix du mode de paiement"
        >
          {PAYMENT_METHODS.map((opt) => {
            const active = method === opt.id;
            const inputId = `payment-${opt.id}`;
            return (
              <label
                key={opt.id}
                htmlFor={inputId}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/30",
                )}
              >
                <input
                  id={inputId}
                  type="radio"
                  name="payment"
                  value={opt.id}
                  checked={active}
                  onChange={() => setMethod(opt.id)}
                  className="size-4 accent-primary cursor-pointer"
                />
                <opt.icon
                  className={cn("size-5", opt.iconClassName)}
                  aria-hidden="true"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{opt.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {opt.description}
                  </p>
                </div>
                {opt.badges && (
                  <div
                    className="flex gap-1 shrink-0"
                    aria-hidden="true"
                  >
                    {opt.badges.map((b) => (
                      <span
                        key={b}
                        className="inline-flex items-center rounded bg-muted text-[10px] font-semibold px-1.5 py-0.5 text-muted-foreground"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                )}
              </label>
            );
          })}
        </fieldset>

        {/* Card form (Stripe placeholder) */}
        {method === "stripe" && (
          <div
            role="group"
            aria-label="Coordonnées de la carte"
            className="mt-6 p-4 border rounded-xl bg-muted/30 space-y-3"
          >
            <div className="space-y-1.5">
              <Label htmlFor="card-number">Numéro de carte</Label>
              <Input
                id="card-number"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="4242 4242 4242 4242"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="card-exp">Expiration</Label>
                <Input
                  id="card-exp"
                  autoComplete="cc-exp"
                  placeholder="MM/AA"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="card-cvc">CVC</Label>
                <Input
                  id="card-cvc"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="123"
                />
              </div>
            </div>
          </div>
        )}

        {(method === "orange_money" || method === "wave") && (
          <div
            role="group"
            aria-label="Coordonnées mobile money"
            className="mt-6 p-4 border rounded-xl bg-muted/30"
          >
            <div className="space-y-1.5">
              <Label htmlFor="mobile-phone">Numéro de téléphone</Label>
              <Input
                id="mobile-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+221 7X XXX XX XX"
              />
            </div>
          </div>
        )}

        <div className="flex justify-between items-center pt-6 flex-wrap gap-3">
          <Button variant="ghost" render={<Link href="/checkout/shipping" />}>
            <ArrowLeft className="size-4" aria-hidden="true" /> Retour
          </Button>
          <Button onClick={handlePayment} disabled={loading}>
            {loading ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Lock className="size-4" aria-hidden="true" />
            )}
            {loading ? "Paiement en cours…" : "Payer maintenant"}
          </Button>
        </div>
      </section>
    </div>
  );
}
