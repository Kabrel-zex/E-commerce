import Link from "next/link";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CheckoutStepper } from "../_components/checkout-stepper";

export default function CheckoutConfirmationPage() {
  // TODO: récupérer la commande créée depuis l'API (orderId via search params ou store)
  const orderNumber = `ORD-${new Date()
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, "")}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  return (
    <div>
      <CheckoutStepper current="confirmation" />

      <div className="max-w-lg mx-auto text-center py-8">
        <div
          aria-hidden="true"
          className="size-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="size-10 text-success" />
        </div>

        <h1 className="text-3xl font-bold mb-2">Commande confirmée !</h1>
        <p className="text-muted-foreground mb-6">
          Merci pour ton achat. Ta commande a bien été reçue et est en cours de
          traitement.
        </p>

        <div
          role="status"
          aria-live="polite"
          className="rounded-xl bg-card text-card-foreground border shadow-sm p-6 mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Package className="size-5 text-primary" aria-hidden="true" />
            <span className="font-semibold">Numéro de commande</span>
          </div>
          <p className="text-2xl font-bold text-primary font-mono tabular-nums">
            {orderNumber}
          </p>
          <p className="text-sm text-muted-foreground mt-3">
            Un email de confirmation a été envoyé avec le détail de ta commande.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button render={<Link href="/account/orders" />}>
            <Package className="size-4" aria-hidden="true" /> Suivre ma commande
          </Button>
          <Button variant="outline" render={<Link href="/products" />}>
            Continuer mes achats{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
