"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Truck, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckoutStepper } from "../_components/checkout-stepper";

interface ShippingOption {
  id: string;
  name: string;
  carrier: string;
  delay: string;
  price: number;
}

const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: "standard",
    name: "Standard",
    carrier: "Colissimo",
    delay: "5 à 7 jours",
    price: 2500,
  },
  {
    id: "express",
    name: "Express",
    carrier: "DHL",
    delay: "2 à 3 jours",
    price: 5000,
  },
  {
    id: "relay",
    name: "Point relais",
    carrier: "Mondial Relay",
    delay: "4 à 6 jours",
    price: 1500,
  },
];

export default function CheckoutShippingPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string>("standard");

  const handleContinue = () => {
    sessionStorage.setItem("checkout_shipping", selected);
    router.push("/checkout/payment");
  };

  return (
    <div>
      <CheckoutStepper current="shipping" />

      <section className="rounded-xl bg-card text-card-foreground border shadow-sm p-6 md:p-8">
        <h1 className="text-xl font-semibold flex items-center gap-2">
          <Truck className="size-5 text-primary" aria-hidden="true" />
          Mode de livraison
        </h1>

        <fieldset
          className="space-y-3 mt-6"
          aria-label="Choix du mode de livraison"
        >
          {SHIPPING_OPTIONS.map((opt) => {
            const active = selected === opt.id;
            const inputId = `shipping-${opt.id}`;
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
                  name="shipping"
                  value={opt.id}
                  checked={active}
                  onChange={() => setSelected(opt.id)}
                  className="size-4 accent-primary cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{opt.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {opt.carrier} — {opt.delay}
                  </p>
                </div>
                <span className="font-bold tabular-nums">
                  {opt.price.toLocaleString("fr-FR")} FCFA
                </span>
              </label>
            );
          })}
        </fieldset>

        <div className="flex justify-between items-center pt-6 flex-wrap gap-3">
          <Button variant="ghost" render={<Link href="/checkout/address" />}>
            <ArrowLeft className="size-4" aria-hidden="true" /> Retour
          </Button>
          <Button onClick={handleContinue}>
            Continuer <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  );
}
